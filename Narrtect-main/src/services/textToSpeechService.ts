// Text-to-Speech Service with Indian Language Support
// Supports multiple TTS providers: Google Cloud, Microsoft Azure, and Browser Native

export interface TTSVoice {
  language: string;
  name: string;
  gender: 'male' | 'female' | 'neutral';
  provider: 'google' | 'azure' | 'browser';
  quality: 'low' | 'medium' | 'high';
}

export interface TTSOptions {
  text: string;
  language: string;
  voice?: string;
  speed?: number;
  pitch?: number;
  volume?: number;
  provider?: 'google' | 'azure' | 'browser';
}

export interface TTSResult {
  audioUrl: string;
  duration: number;
  language: string;
  provider: string;
  success: boolean;
  error?: string;
}

// Indian Languages Configuration
export const INDIAN_LANGUAGES = {
  'Hindi': {
    code: 'hi-IN',
    voices: ['hi-IN-Standard-A', 'hi-IN-Standard-B', 'hi-IN-Standard-C', 'hi-IN-Standard-D'],
    nativeName: 'हिंदी',
    region: 'India'
  },
  'Bengali': {
    code: 'bn-IN',
    voices: ['bn-IN-Standard-A', 'bn-IN-Standard-B'],
    nativeName: 'বাংলা',
    region: 'India'
  },
  'Tamil': {
    code: 'ta-IN',
    voices: ['ta-IN-Standard-A', 'ta-IN-Standard-B'],
    nativeName: 'தமிழ்',
    region: 'India'
  },
  'Telugu': {
    code: 'te-IN',
    voices: ['te-IN-Standard-A', 'te-IN-Standard-B'],
    nativeName: 'తెలుగు',
    region: 'India'
  },
  'Marathi': {
    code: 'mr-IN',
    voices: ['mr-IN-Standard-A', 'mr-IN-Standard-B'],
    nativeName: 'मराठी',
    region: 'India'
  },
  'Gujarati': {
    code: 'gu-IN',
    voices: ['gu-IN-Standard-A', 'gu-IN-Standard-B'],
    nativeName: 'ગુજરાતી',
    region: 'India'
  },
  'Kannada': {
    code: 'kn-IN',
    voices: ['kn-IN-Standard-A', 'kn-IN-Standard-B'],
    nativeName: 'ಕನ್ನಡ',
    region: 'India'
  },
  'Malayalam': {
    code: 'ml-IN',
    voices: ['ml-IN-Standard-A', 'ml-IN-Standard-B'],
    nativeName: 'മലയാളം',
    region: 'India'
  },
  'Punjabi': {
    code: 'pa-IN',
    voices: ['pa-IN-Standard-A', 'pa-IN-Standard-B'],
    nativeName: 'ਪੰਜਾਬੀ',
    region: 'India'
  },
  'Urdu': {
    code: 'ur-IN',
    voices: ['ur-IN-Standard-A', 'ur-IN-Standard-B'],
    nativeName: 'اردو',
    region: 'India'
  },
  'Odia': {
    code: 'or-IN',
    voices: ['or-IN-Standard-A', 'or-IN-Standard-B'],
    nativeName: 'ଓଡ଼ିଆ',
    region: 'India'
  },
  'Assamese': {
    code: 'as-IN',
    voices: ['as-IN-Standard-A', 'as-IN-Standard-B'],
    nativeName: 'অসমীয়া',
    region: 'India'
  },
  'Sanskrit': {
    code: 'sa-IN',
    voices: ['sa-IN-Standard-A', 'sa-IN-Standard-B'],
    nativeName: 'संस्कृतम्',
    region: 'India'
  }
};

// Global Languages (including Indian)
export const SUPPORTED_LANGUAGES = {
  ...INDIAN_LANGUAGES,
  'English': {
    code: 'en-US',
    voices: ['en-US-Standard-A', 'en-US-Standard-B', 'en-US-Standard-C', 'en-US-Standard-D'],
    nativeName: 'English',
    region: 'United States'
  },
  'Spanish': {
    code: 'es-ES',
    voices: ['es-ES-Standard-A', 'es-ES-Standard-B', 'es-ES-Standard-C', 'es-ES-Standard-D'],
    nativeName: 'Español',
    region: 'Spain'
  },
  'French': {
    code: 'fr-FR',
    voices: ['fr-FR-Standard-A', 'fr-FR-Standard-B', 'fr-FR-Standard-C', 'fr-FR-Standard-D'],
    nativeName: 'Français',
    region: 'France'
  },
  'German': {
    code: 'de-DE',
    voices: ['de-DE-Standard-A', 'de-DE-Standard-B', 'de-DE-Standard-C', 'de-DE-Standard-D'],
    nativeName: 'Deutsch',
    region: 'Germany'
  },
  'Italian': {
    code: 'it-IT',
    voices: ['it-IT-Standard-A', 'it-IT-Standard-B', 'it-IT-Standard-C', 'it-IT-Standard-D'],
    nativeName: 'Italiano',
    region: 'Italy'
  },
  'Portuguese': {
    code: 'pt-BR',
    voices: ['pt-BR-Standard-A', 'pt-BR-Standard-B', 'pt-BR-Standard-C', 'pt-BR-Standard-D'],
    nativeName: 'Português',
    region: 'Brazil'
  },
  'Russian': {
    code: 'ru-RU',
    voices: ['ru-RU-Standard-A', 'ru-RU-Standard-B', 'ru-RU-Standard-C', 'ru-RU-Standard-D'],
    nativeName: 'Русский',
    region: 'Russia'
  },
  'Japanese': {
    code: 'ja-JP',
    voices: ['ja-JP-Standard-A', 'ja-JP-Standard-B', 'ja-JP-Standard-C', 'ja-JP-Standard-D'],
    nativeName: '日本語',
    region: 'Japan'
  },
  'Korean': {
    code: 'ko-KR',
    voices: ['ko-KR-Standard-A', 'ko-KR-Standard-B', 'ko-KR-Standard-C', 'ko-KR-Standard-D'],
    nativeName: '한국어',
    region: 'South Korea'
  },
  'Chinese': {
    code: 'zh-CN',
    voices: ['zh-CN-Standard-A', 'zh-CN-Standard-B', 'zh-CN-Standard-C', 'zh-CN-Standard-D'],
    nativeName: '中文',
    region: 'China'
  },
  'Arabic': {
    code: 'ar-SA',
    voices: ['ar-SA-Standard-A', 'ar-SA-Standard-B', 'ar-SA-Standard-C', 'ar-SA-Standard-D'],
    nativeName: 'العربية',
    region: 'Saudi Arabia'
  },
  'Turkish': {
    code: 'tr-TR',
    voices: ['tr-TR-Standard-A', 'tr-TR-Standard-B', 'tr-TR-Standard-C', 'tr-TR-Standard-D'],
    nativeName: 'Türkçe',
    region: 'Turkey'
  }
};

class TextToSpeechService {
  private googleApiKey: string | null = null;
  private azureApiKey: string | null = null;
  private azureRegion: string | null = null;

  constructor() {
    // Initialize with environment variables if available
    this.googleApiKey = process.env.REACT_APP_GOOGLE_CLOUD_API_KEY || null;
    this.azureApiKey = process.env.REACT_APP_AZURE_SPEECH_KEY || null;
    this.azureRegion = process.env.REACT_APP_AZURE_SPEECH_REGION || null;
  }

  // Set API keys dynamically
  setGoogleApiKey(apiKey: string) {
    this.googleApiKey = apiKey;
  }

  setAzureCredentials(apiKey: string, region: string) {
    this.azureApiKey = apiKey;
    this.azureRegion = region;
  }

  // Get available languages
  getAvailableLanguages() {
    return Object.keys(SUPPORTED_LANGUAGES);
  }

  // Get Indian languages specifically
  getIndianLanguages() {
    return Object.keys(INDIAN_LANGUAGES);
  }

  // Get language info
  getLanguageInfo(language: string) {
    return SUPPORTED_LANGUAGES[language as keyof typeof SUPPORTED_LANGUAGES];
  }

  // Get voices for a language
  getVoicesForLanguage(language: string) {
    const langInfo = this.getLanguageInfo(language);
    return langInfo ? langInfo.voices : [];
  }

  // Main TTS function
  async synthesizeSpeech(options: TTSOptions): Promise<TTSResult> {
    const { text, language, provider = 'browser', voice, speed = 1.0, pitch = 1.0, volume = 1.0 } = options;

    try {
      switch (provider) {
        case 'google':
          return await this.synthesizeWithGoogle(text, language, voice, speed, pitch, volume);
        case 'azure':
          return await this.synthesizeWithAzure(text, language, voice, speed, pitch, volume);
        case 'browser':
        default:
          return await this.synthesizeWithBrowser(text, language, speed, pitch, volume);
      }
    } catch (error) {
      console.error('TTS synthesis failed:', error);
      return {
        audioUrl: '',
        duration: 0,
        language,
        provider,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // Google Cloud TTS
  private async synthesizeWithGoogle(
    text: string, 
    language: string, 
    voice?: string, 
    speed: number = 1.0, 
    pitch: number = 1.0, 
    volume: number = 1.0
  ): Promise<TTSResult> {
    if (!this.googleApiKey) {
      throw new Error('Google Cloud API key not configured');
    }

    const langInfo = this.getLanguageInfo(language);
    if (!langInfo) {
      throw new Error(`Language ${language} not supported`);
    }

    const requestBody = {
      input: { text },
      voice: {
        languageCode: langInfo.code,
        name: voice || langInfo.voices[0],
        ssmlGender: 'NEUTRAL'
      },
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: speed,
        pitch: pitch,
        volumeGainDb: Math.log10(volume) * 20
      }
    };

    try {
      const response = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${this.googleApiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody)
        }
      );

      if (!response.ok) {
        throw new Error(`Google TTS API error: ${response.status}`);
      }

      const data = await response.json();
      const audioContent = data.audioContent;
      
      // Convert base64 to blob
      const audioBlob = this.base64ToBlob(audioContent, 'audio/mp3');
      const audioUrl = URL.createObjectURL(audioBlob);

      return {
        audioUrl,
        duration: this.estimateDuration(text, speed),
        language,
        provider: 'google',
        success: true
      };
    } catch (error) {
      throw new Error(`Google TTS failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Microsoft Azure TTS
  private async synthesizeWithAzure(
    text: string, 
    language: string, 
    voice?: string, 
    speed: number = 1.0, 
    pitch: number = 1.0, 
    volume: number = 1.0
  ): Promise<TTSResult> {
    if (!this.azureApiKey || !this.azureRegion) {
      throw new Error('Azure Speech credentials not configured');
    }

    const langInfo = this.getLanguageInfo(language);
    if (!langInfo) {
      throw new Error(`Language ${language} not supported`);
    }

    const ssml = `
      <speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${langInfo.code}">
        <voice name="${voice || langInfo.voices[0]}">
          <prosody rate="${speed}" pitch="${pitch}" volume="${volume}">
            ${text}
          </prosody>
        </voice>
      </speak>
    `;

    try {
      const response = await fetch(
        `https://${this.azureRegion}.tts.speech.microsoft.com/cognitiveservices/v1`,
        {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': this.azureApiKey,
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-16khz-128kbitrate-mono-mp3'
          },
          body: ssml
        }
      );

      if (!response.ok) {
        throw new Error(`Azure TTS API error: ${response.status}`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      return {
        audioUrl,
        duration: this.estimateDuration(text, speed),
        language,
        provider: 'azure',
        success: true
      };
    } catch (error) {
      throw new Error(`Azure TTS failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Browser Native TTS (Fallback)
  private async synthesizeWithBrowser(
    text: string, 
    language: string, 
    speed: number = 1.0, 
    pitch: number = 1.0, 
    volume: number = 1.0
  ): Promise<TTSResult> {
    return new Promise((resolve, reject) => {
      if (!window.speechSynthesis) {
        reject(new Error('Speech synthesis not supported in this browser'));
        return;
      }

      const langInfo = this.getLanguageInfo(language);
      if (!langInfo) {
        reject(new Error(`Language ${language} not supported`));
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langInfo.code;
      utterance.rate = speed;
      utterance.pitch = pitch;
      utterance.volume = volume;

      utterance.onstart = () => {
        console.log('Browser TTS started');
      };

      utterance.onend = () => {
        console.log('Browser TTS completed');
        resolve({
          audioUrl: '', // Browser TTS doesn't provide audio URL
          duration: this.estimateDuration(text, speed),
          language,
          provider: 'browser',
          success: true
        });
      };

      utterance.onerror = (event) => {
        reject(new Error(`Browser TTS error: ${event.error}`));
      };

      window.speechSynthesis.speak(utterance);
    });
  }

  // Utility functions
  private base64ToBlob(base64: string, mimeType: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }

  private estimateDuration(text: string, speed: number): number {
    // Rough estimate: average speaking rate is 150 words per minute
    const words = text.split(' ').length;
    const baseDuration = (words / 150) * 60; // in seconds
    return baseDuration / speed;
  }

  // Clean up audio URLs
  revokeAudioUrl(audioUrl: string) {
    if (audioUrl && audioUrl.startsWith('blob:')) {
      URL.revokeObjectURL(audioUrl);
    }
  }

  // Stop browser TTS
  stopBrowserTTS() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }
}

// Create singleton instance
const textToSpeechService = new TextToSpeechService();

export default textToSpeechService;
export { INDIAN_LANGUAGES, SUPPORTED_LANGUAGES };
