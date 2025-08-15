const express = require('express');
const router = express.Router();
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const Story = require('../models/Story');
const geminiService = require('../services/geminiService');

// Configure multer for audio file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'), false);
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  }
});

// Get all stories with pagination and filters
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, language, region, genre, search } = req.query;
    
    let query = { status: 'approved' };
    
    if (language) query.originalLanguage = language;
    if (region) query.region = region;
    if (genre) query.genre = genre;
    if (search) {
      query.$text = { $search: search };
    }
    
    const stories = await Story.find(query)
      .sort({ uploadedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    
    const total = await Story.countDocuments(query);
    
    res.json({
      stories,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get story by ID
router.get('/:id', async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) {
      return res.status(404).json({ error: 'Story not found' });
    }
    
    // Increment play count
    story.playCount += 1;
    await story.save();
    
    res.json(story);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload new story with audio
router.post('/upload', upload.single('audio'), async (req, res) => {
  try {
    const {
      title,
      description,
      storyteller,
      originalLanguage,
      region,
      culturalContext,
      genre,
      allowTranslation,
      allowDataset,
      licenseType
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'Audio file is required' });
    }

    // Create audio URL (in production, this would be a CDN URL)
    const audioUrl = `/uploads/${req.file.filename}`;

    // Create new story
    const story = new Story({
      title,
      description,
      storyteller,
      originalLanguage,
      region,
      culturalContext,
      genre,
      duration: 0, // Will be calculated from audio
      audioUrl,
      transcription: description, // Initial transcription
      availableLanguages: [originalLanguage, 'English'],
      allowTranslation: allowTranslation === 'true',
      allowDataset: allowDataset === 'true',
      licenseType
    });

    await story.save();
    
    res.status(201).json({
      message: 'Story uploaded successfully',
      storyId: story._id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Translate story
router.post('/:id/translate', async (req, res) => {
  try {
    const { targetLanguage } = req.body;
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({ error: 'Story not found' });
    }

    // Check if translation already exists
    const existingTranslation = story.translations.find(t => t.language === targetLanguage);
    if (existingTranslation) {
      return res.json({ translation: existingTranslation.text });
    }

    // Generate translation using Gemini
    const translatedText = await geminiService.translateText(
      story.transcription,
      targetLanguage,
      story.originalLanguage
    );

    // Add translation to story
    story.translations.push({
      language: targetLanguage,
      text: translatedText
    });

    // Update available languages
    if (!story.availableLanguages.includes(targetLanguage)) {
      story.availableLanguages.push(targetLanguage);
    }

    await story.save();
    
    res.json({ translation: translatedText });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate summary
router.post('/:id/summarize', async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({ error: 'Story not found' });
    }

    // Generate summary using Gemini
    const summary = await geminiService.summarizeText(story.transcription);
    
    // Update story with summary
    story.summary = summary;
    await story.save();
    
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Like story
router.post('/:id/like', async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({ error: 'Story not found' });
    }

    story.likes += 1;
    await story.save();
    
    res.json({ likes: story.likes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search stories
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const stories = await Story.find(
      { $text: { $search: query }, status: 'approved' },
      { score: { $meta: "textScore" } }
    )
    .sort({ score: { $meta: "textScore" } })
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .exec();
    
    const total = await Story.countDocuments({ $text: { $search: query }, status: 'approved' });
    
    res.json({
      stories,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
