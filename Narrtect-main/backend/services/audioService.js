const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const geminiService = require('./geminiService');

class AudioService {
  constructor() {
    this.uploadsDir = path.join(__dirname, '../uploads');
  }

  // Save audio blob from frontend
  async saveAudioBlob(audioBlob, filename) {
    try {
      // Convert base64 or blob data to file
      const buffer = Buffer.from(audioBlob, 'base64');
      const filePath = path.join(this.uploadsDir, filename);
      
      fs.writeFileSync(filePath, buffer);
      
      return {
        success: true,
        filePath: filePath,
        filename: filename,
        size: buffer.length
      };
    } catch (error) {
      console.error('Error saving audio blob:', error);
      throw new Error(`Failed to save audio: ${error.message}`);
    }
  }

  // Get audio file info
  async getAudioInfo(filePath) {
    try {
      const stats = fs.statSync(filePath);
      return {
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime
      };
    } catch (error) {
      console.error('Error getting audio info:', error);
      throw new Error(`Failed to get audio info: ${error.message}`);
    }
  }

  // Delete audio file
  async deleteAudioFile(filename) {
    try {
      const filePath = path.join(this.uploadsDir, filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return { success: true, message: 'File deleted successfully' };
      }
      return { success: false, message: 'File not found' };
    } catch (error) {
      console.error('Error deleting audio file:', error);
      throw new Error(`Failed to delete audio: ${error.message}`);
    }
  }

  // Generate unique filename
  generateFilename(originalName, extension = 'webm') {
    const timestamp = Date.now();
    const uniqueId = uuidv4().substring(0, 8);
    const cleanName = originalName.replace(/[^a-zA-Z0-9]/g, '_');
    return `${cleanName}_${timestamp}_${uniqueId}.${extension}`;
  }

  // Validate audio file
  validateAudioFile(file) {
    const allowedTypes = ['audio/webm', 'audio/mp4', 'audio/wav', 'audio/mpeg'];
    const maxSize = 50 * 1024 * 1024; // 50MB
    
    if (!allowedTypes.includes(file.mimetype)) {
      throw new Error('Invalid audio file type. Supported: webm, mp4, wav, mpeg');
    }
    
    if (file.size > maxSize) {
      throw new Error('Audio file too large. Maximum size: 50MB');
    }
    
    return true;
  }

  // Get file extension from MIME type
  getExtensionFromMimeType(mimeType) {
    const mimeToExt = {
      'audio/webm': 'webm',
      'audio/mp4': 'mp4',
      'audio/wav': 'wav',
      'audio/mpeg': 'mp3'
    };
    return mimeToExt[mimeType] || 'webm';
  }
}

module.exports = new AudioService();
