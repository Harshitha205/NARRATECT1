# Narrtect - Cultural Stories Platform

A platform for sharing and discovering cultural stories from around the world, powered by AI translation and summarization.

## Features

- 🎤 **Audio Recording**: Record and upload cultural stories
- 🌍 **Multi-language Support**: Stories in multiple languages with AI translation
- 📚 **Story Management**: Upload, organize, and share cultural stories
- 🤖 **AI Integration**: Gemini AI for translation, summarization, and story generation
- 🎵 **Audio Playback**: High-quality audio player with progress tracking
- 🏆 **Rewards System**: Earn points for contributing stories
- 🔍 **Advanced Search**: Search by language, region, genre, and content

## Tech Stack

### Frontend
- React 18 + TypeScript
- Tailwind CSS
- Vite
- Lucide React Icons

### Backend
- Node.js + Express
- MongoDB with Mongoose
- Google Gemini AI API
- Multer for file uploads

## Prerequisites

- Node.js 18+ 
- MongoDB 6+
- Google Gemini API key

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd Narrtect-main

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Backend Setup

```bash
cd backend

# Create environment file
cp config.env.example config.env
# Edit config.env with your settings

# Start MongoDB (make sure MongoDB is running)
# On Windows: Start MongoDB service
# On macOS: brew services start mongodb-community
# On Linux: sudo systemctl start mongod

# Start the backend server
npm run dev
# or
npm start
```

The backend will start on `http://localhost:5000`

### 3. Frontend Setup

```bash
# In the root directory
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Environment Configuration

Create `backend/config.env`:

```env
MONGODB_URI=mongodb://localhost:27017/narrtect
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
NODE_ENV=development
```

## API Endpoints

### Stories
- `GET /api/stories` - Get all stories with filters
- `GET /api/stories/:id` - Get story by ID
- `POST /api/stories/upload` - Upload new story with audio
- `POST /api/stories/:id/translate` - Translate story to target language
- `POST /api/stories/:id/summarize` - Generate story summary
- `POST /api/stories/:id/like` - Like a story
- `GET /api/stories/search/:query` - Search stories

### Health Check
- `GET /health` - Server health status

## Database Schema

### Story Collection
```javascript
{
  title: String,
  description: String,
  storyteller: String,
  originalLanguage: String,
  region: String,
  culturalContext: String,
  duration: Number,
  audioUrl: String,
  transcription: String,
  translations: [{
    language: String,
    text: String,
    translatedAt: Date
  }],
  summary: String,
  likes: Number,
  playCount: Number,
  rewardPoints: Number,
  availableLanguages: [String],
  culturalNote: String,
  genre: String,
  allowTranslation: Boolean,
  allowDataset: Boolean,
  licenseType: String,
  uploadedAt: Date,
  status: String
}
```

## Usage

### Recording a Story
1. Click "Record Story" button
2. Grant microphone permissions
3. Record your cultural story
4. Add metadata (title, language, region, etc.)
5. Upload to the platform

### Listening to Stories
1. Browse stories on the home page
2. Use filters to find specific languages/regions
3. Click play to listen
4. Use the progress bar to navigate
5. Like stories to support storytellers

### Translation
1. Select a story
2. Choose target language
3. AI will translate the story
4. Translations are saved for future use

## Development

### Backend Development
```bash
cd backend
npm run dev  # Start with nodemon for auto-reload
```

### Frontend Development
```bash
npm run dev  # Start Vite dev server
npm run build  # Build for production
npm run preview  # Preview production build
```

### Database Management
```bash
# Connect to MongoDB
mongosh mongodb://localhost:27017/narrtect

# View collections
show collections

# Query stories
db.stories.find().pretty()
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in config.env
   - Verify MongoDB port (default: 27017)

2. **Audio Recording Issues**
   - Check browser permissions for microphone
   - Ensure HTTPS in production (required for MediaRecorder)
   - Check browser compatibility

3. **Gemini API Errors**
   - Verify API key in config.env
   - Check API quota and limits
   - Ensure proper API key format

4. **File Upload Issues**
   - Check uploads directory permissions
   - Verify file size limits (50MB max)
   - Check supported audio formats

### Debug Mode

Enable debug logging in the backend:
```bash
NODE_ENV=development DEBUG=* npm run dev
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

## Roadmap

- [ ] User authentication and profiles
- [ ] Advanced audio processing
- [ ] Community features and comments
- [ ] Mobile app development
- [ ] Offline story caching
- [ ] Story collaboration tools
- [ ] Analytics and insights
- [ ] Multi-format export (PDF, eBook)