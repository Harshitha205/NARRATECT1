// Text-to-Speech Configuration
// This file contains API keys and configuration for different TTS providers

export const TTS_CONFIG = {
  // Google Cloud Text-to-Speech
  GOOGLE_CLOUD: {
    API_KEY: process.env.REACT_APP_GOOGLE_CLOUD_API_KEY || 'YOUR_GOOGLE_CLOUD_API_KEY',
    ENABLED: true,
    COST_PER_1M_CHARS: 4, // USD
    QUALITY: 'high',
    SUPPORTED_LANGUAGES: [
      'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi', 'Gujarati', 
      'Kannada', 'Malayalam', 'Punjabi', 'Urdu', 'Odia', 'Assamese', 'Sanskrit',
      'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 
      'Russian', 'Japanese', 'Korean', 'Chinese', 'Arabic', 'Turkish'
    ]
  },

  // Microsoft Azure Speech Services
  AZURE_SPEECH: {
    API_KEY: process.env.REACT_APP_AZURE_SPEECH_KEY || 'YOUR_AZURE_SPEECH_KEY',
    REGION: process.env.REACT_APP_AZURE_SPEECH_REGION || 'eastus',
    ENABLED: false,
    COST_PER_1M_CHARS: 16, // USD
    QUALITY: 'high',
    SUPPORTED_LANGUAGES: [
      'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi', 'Gujarati', 
      'Kannada', 'Malayalam', 'Punjabi', 'Urdu', 'Odia', 'Assamese', 'Sanskrit',
      'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 
      'Russian', 'Japanese', 'Korean', 'Chinese', 'Arabic', 'Turkish'
    ]
  },

  // Browser Native TTS (Fallback)
  BROWSER_NATIVE: {
    ENABLED: true,
    COST_PER_1M_CHARS: 0, // Free
    QUALITY: 'medium',
    SUPPORTED_LANGUAGES: [
      'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 
      'Russian', 'Japanese', 'Korean', 'Chinese', 'Hindi', 'Arabic'
    ]
  }
};

// Default TTS Provider Priority
export const DEFAULT_TTS_PROVIDER = 'google'; // 'google' | 'azure' | 'browser'

// Language Detection Settings
export const LANGUAGE_DETECTION = {
  AUTO_DETECT: true,
  FALLBACK_LANGUAGE: 'English',
  PREFERRED_INDIAN_LANGUAGES: ['Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi']
};

// Voice Settings
export const VOICE_SETTINGS = {
  DEFAULT_SPEED: 1.0,
  DEFAULT_PITCH: 1.0,
  DEFAULT_VOLUME: 1.0,
  SPEED_RANGE: { min: 0.25, max: 4.0 },
  PITCH_RANGE: { min: 0.5, max: 2.0 },
  VOLUME_RANGE: { min: 0.0, max: 1.0 }
};

// Audio Quality Settings
export const AUDIO_QUALITY = {
  GOOGLE: {
    ENCODING: 'MP3',
    SAMPLE_RATE: 24000,
    BITRATE: 128000
  },
  AZURE: {
    ENCODING: 'MP3',
    SAMPLE_RATE: 16000,
    BITRATE: 128000
  },
  BROWSER: {
    ENCODING: 'default',
    SAMPLE_RATE: 'default',
    BITRATE: 'default'
  }
};

// Cost Calculator
export const calculateTTSCost = (textLength: number, provider: keyof typeof TTS_CONFIG): number => {
  const config = TTS_CONFIG[provider];
  if (!config.ENABLED) return 0;
  
  const charsInMillions = textLength / 1000000;
  return charsInMillions * config.COST_PER_1M_CHARS;
};

// Provider Selection Helper
export const getBestTTSProvider = (language: string, budget?: number): string => {
  const providers = Object.entries(TTS_CONFIG)
    .filter(([_, config]) => config.ENABLED)
    .filter(([_, config]) => config.SUPPORTED_LANGUAGES.includes(language))
    .sort((a, b) => a[1].COST_PER_1M_CHARS - b[1].COST_PER_1M_CHARS);

  if (providers.length === 0) return 'browser';

  // If budget is specified, find the best quality within budget
  if (budget !== undefined) {
    const affordableProviders = providers.filter(([_, config]) => 
      config.COST_PER_1M_CHARS <= budget
    );
    
    if (affordableProviders.length > 0) {
      return affordableProviders[0][0];
    }
  }

  // Return the cheapest available provider
  return providers[0][0];
};

// Language Grouping
export const LANGUAGE_GROUPS = {
  INDIAN_SUBCONTINENT: [
    'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi', 'Gujarati', 
    'Kannada', 'Malayalam', 'Punjabi', 'Urdu', 'Odia', 'Assamese', 'Sanskrit'
  ],
  EUROPEAN: [
    'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian'
  ],
  ASIAN: [
    'Japanese', 'Korean', 'Chinese', 'Thai', 'Vietnamese', 'Indonesian', 'Malay'
  ],
  MIDDLE_EASTERN: [
    'Arabic', 'Turkish', 'Hebrew', 'Persian'
  ]
};

export default TTS_CONFIG;
