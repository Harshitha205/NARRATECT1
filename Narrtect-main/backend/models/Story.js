const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  storyteller: {
    type: String,
    required: true
  },
  originalLanguage: {
    type: String,
    required: true
  },
  region: {
    type: String,
    required: true
  },
  culturalContext: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  audioUrl: {
    type: String,
    required: true
  },
  transcription: {
    type: String,
    required: true
  },
  translations: [{
    language: String,
    text: String,
    translatedAt: { type: Date, default: Date.now }
  }],
  summary: {
    type: String
  },
  likes: {
    type: Number,
    default: 0
  },
  playCount: {
    type: Number,
    default: 0
  },
  rewardPoints: {
    type: Number,
    default: 50
  },
  availableLanguages: [{
    type: String
  }],
  culturalNote: String,
  genre: {
    type: String,
    enum: ['folktale', 'legend', 'personal', 'historical', 'educational', 'spiritual'],
    default: 'folktale'
  },
  allowTranslation: {
    type: Boolean,
    default: true
  },
  allowDataset: {
    type: Boolean,
    default: false
  },
  licenseType: {
    type: String,
    default: 'creative-commons'
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

// Index for better search performance
storySchema.index({ title: 'text', description: 'text', originalLanguage: 'text', region: 'text' });

module.exports = mongoose.model('Story', storySchema);
