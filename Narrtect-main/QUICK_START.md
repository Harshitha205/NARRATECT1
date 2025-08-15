# 🚀 Quick Start Guide

Get Narrtect running in 5 minutes!

## Prerequisites
- Node.js 18+ installed
- MongoDB running on localhost:27017
- Google Gemini API key

## ⚡ Quick Setup

### 1. Install Dependencies
```bash
# Frontend
npm install

# Backend
cd backend
npm install
cd ..
```

### 2. Configure Environment
Create `backend/config.env`:
```env
MONGODB_URI=mongodb://localhost:27017/narrtect
GEMINI_API_KEY=AIzaSyBtt7igARR56IqX4YXNQEtoUT2jfjoXpIM
PORT=5000
NODE_ENV=development
```

### 3. Start Both Servers
```bash
# Option 1: Use the start script (Windows)
start.bat

# Option 2: Use the start script (Linux/Mac)
./start.sh

# Option 3: Use npm (recommended)
npm run start:full

# Option 4: Start manually
# Terminal 1: cd backend && npm run dev
# Terminal 2: npm run dev
```

### 4. Access the Platform
- 🌐 Frontend: http://localhost:5173
- 🔧 Backend: http://localhost:5000
- 📊 Health Check: http://localhost:5000/health

## 🧪 Test the System

### Test Backend
```bash
curl http://localhost:5000/health
# Should return: {"status":"OK","database":"Connected"}
```

### Test Frontend
1. Open http://localhost:5173
2. Click "Record Story" 
3. Grant microphone permission
4. Record a short story
5. Fill in metadata
6. Upload

### Test Audio Playback
1. Upload a story
2. Go to home page
3. Click play button on story card
4. Audio should play with progress bar

## 🔧 Troubleshooting

### MongoDB Issues
```bash
# Check if MongoDB is running
mongosh mongodb://localhost:27017/narrtect

# If not running, start it:
# Windows: Start MongoDB service
# Mac: brew services start mongodb-community  
# Linux: sudo systemctl start mongod
```

### Port Issues
```bash
# Check if ports are in use
netstat -an | findstr :5000
netstat -an | findstr :5173

# Kill processes if needed
taskkill /F /PID <PID>
```

### Audio Issues
- Ensure HTTPS in production
- Check browser permissions
- Try different browsers (Chrome recommended)

## 📱 Features to Test

- ✅ Audio recording and playback
- ✅ Story upload with metadata
- ✅ Audio progress tracking
- ✅ Story filtering and search
- ✅ Backend API endpoints
- ✅ MongoDB integration
- ✅ Gemini AI integration

## 🎯 Next Steps

1. **Customize Stories**: Add your own cultural stories
2. **Test Translation**: Use Gemini AI to translate stories
3. **Explore API**: Test all backend endpoints
4. **Modify UI**: Customize the frontend design
5. **Add Features**: Implement user authentication, comments, etc.

## 🆘 Need Help?

- Check the main README.md for detailed documentation
- Review browser console for frontend errors
- Check backend terminal for server errors
- Verify MongoDB connection and collections

---

**Happy Storytelling! 🎭✨**
