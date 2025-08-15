import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Globe, Settings, Mic } from 'lucide-react';
import textToSpeechService, { INDIAN_LANGUAGES, SUPPORTED_LANGUAGES } from '../services/textToSpeechService';
import TTS_CONFIG from '../config/ttsConfig';

interface TTSDemoProps {
  onClose: () => void;
}

const TTSDemo: React.FC<TTSDemoProps> = ({ onClose }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('Hindi');
  const [selectedProvider, setSelectedProvider] = useState<'google' | 'azure' | 'browser'>('google');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [isConfigured, setIsConfigured] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [volume, setVolume] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);

  // Sample texts in different Indian languages
  const sampleTexts = {
    'Hindi': 'नमस्ते! मैं आपकी कहानी सुन रहा हूं। यह एक सुंदर दिन है।',
    'Bengali': 'হ্যালো! আমি আপনার গল্প শুনছি। এটি একটি সুন্দর দিন।',
    'Tamil': 'வணக்கம்! நான் உங்கள் கதையைக் கேட்கிறேன். இது ஒரு அழகான நாள்.',
    'Telugu': 'నమస్కారం! నేను మీ కథ వింటున్నాను. ఇది ఒక అందమైన రోజు.',
    'Marathi': 'नमस्कार! मी तुमची कथा ऐकत आहे. हा एक सुंदर दिवस आहे.',
    'Gujarati': 'નમસ્તે! હું તમારી વાર્તા સાંભળી રહ્યો છું. આ એક સુંદર દિવસ છે.',
    'Kannada': 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಕಥೆಯನ್ನು ಕೇಳುತ್ತಿದ್ದೇನೆ. ಇದು ಒಂದು ಸುಂದರವಾದ ದಿನ.',
    'Malayalam': 'നമസ്കാരം! ഞാൻ നിങ്ങളുടെ കഥ കേൾക്കുന്നു. ഇത് ഒരു സുന്ദരമായ ദിവസമാണ്.',
    'Punjabi': 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡੀ ਕਹਾਣੀ ਸੁਣ ਰਿਹਾ ਹਾਂ। ਇਹ ਇੱਕ ਸੁੰਦਰ ਦਿਨ ਹੈ।',
    'Urdu': 'السلام علیکم! میں آپ کی کہانی سن رہا ہوں۔ یہ ایک خوبصورت دن ہے۔',
    'Odia': 'ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କ କାହାଣୀ ଶୁଣୁଛି। ଏହା ଏକ ସୁନ୍ଦର ଦିନ।',
    'Assamese': 'নমস্কাৰ! মই আপোনাৰ কাহিনী শুনি আছোঁ। এইটো এটা সুন্দৰ দিন।',
    'Sanskrit': 'नमस्ते! अहं भवतः कथां शृणोमि। एषः एकः सुन्दरः दिनः।'
  };

  useEffect(() => {
    // Check if TTS is configured
    checkTTSConfiguration();
  }, []);

  const checkTTSConfiguration = () => {
    const googleKey = process.env.REACT_APP_GOOGLE_CLOUD_API_KEY;
    const azureKey = process.env.REACT_APP_AZURE_SPEECH_KEY;
    
    if (googleKey && googleKey !== 'YOUR_GOOGLE_CLOUD_API_KEY') {
      textToSpeechService.setGoogleApiKey(googleKey);
      setIsConfigured(true);
    } else if (azureKey && azureKey !== 'YOUR_AZURE_SPEECH_KEY') {
      const region = process.env.REACT_APP_AZURE_SPEECH_REGION || 'eastus';
      textToSpeechService.setAzureCredentials(azureKey, region);
      setIsConfigured(true);
    }
  };

  const handlePlayTTS = async () => {
    if (isPlaying) {
      stopTTS();
      return;
    }

    const text = sampleTexts[selectedLanguage as keyof typeof sampleTexts] || 'Hello, how are you?';
    
    try {
      setIsPlaying(true);
      
      const result = await textToSpeechService.synthesizeSpeech({
        text,
        language: selectedLanguage,
        provider: selectedProvider,
        speed,
        pitch,
        volume: isMuted ? 0 : volume
      });

      if (result.success && result.audioUrl) {
        const audio = new Audio(result.audioUrl);
        audio.volume = isMuted ? 0 : volume;
        
        audio.onended = () => {
          setIsPlaying(false);
          setCurrentAudio(null);
        };

        audio.onerror = () => {
          console.error('Audio playback error');
          setIsPlaying(false);
          setCurrentAudio(null);
        };

        setCurrentAudio(audio);
        audio.play();
      } else {
        console.error('TTS failed:', result.error);
        setIsPlaying(false);
      }
    } catch (error) {
      console.error('TTS error:', error);
      setIsPlaying(false);
    }
  };

  const stopTTS = () => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setCurrentAudio(null);
    }
    setIsPlaying(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (currentAudio) {
      currentAudio.volume = !isMuted ? volume : 0;
    }
  };

  const handleLanguageChange = (language: string) => {
    console.log('Language changed to:', language);
    setSelectedLanguage(language);
    stopTTS();
    
    // Force immediate update
    console.log('Language selection updated to:', language);
    
    // Test if the language is properly set
    const langInfo = INDIAN_LANGUAGES[language as keyof typeof INDIAN_LANGUAGES];
    if (langInfo) {
      console.log('✅ Language info found:', langInfo.nativeName, langInfo.code);
    } else {
      console.error('❌ Language info not found for:', language);
    }
  };

  const handleProviderChange = (provider: 'google' | 'azure' | 'browser') => {
    setSelectedProvider(provider);
    stopTTS();
  };

  const getProviderStatus = (provider: string) => {
    const config = TTS_CONFIG[provider.toUpperCase() as keyof typeof TTS_CONFIG];
    return config?.ENABLED ? '✅' : '❌';
  };

  const getProviderCost = (provider: string) => {
    const config = TTS_CONFIG[provider.toUpperCase() as keyof typeof TTS_CONFIG];
    return config ? `$${config.COST_PER_1M_CHARS}` : 'N/A';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Text-to-Speech Demo</h2>
              <p className="text-gray-600 dark:text-gray-300">Test Indian Languages & TTS Providers</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        {/* Configuration Status */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Settings className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-blue-900 dark:text-blue-100">TTS Configuration</span>
            </div>
            <div className="text-sm">
              {isConfigured ? (
                <span className="text-green-600 dark:text-green-400">✅ Configured</span>
              ) : (
                <span className="text-orange-600 dark:text-orange-400">⚠️ Not Configured</span>
              )}
            </div>
          </div>
          
          {!isConfigured && (
            <div className="mt-3 p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <p className="text-sm text-orange-800 dark:text-orange-200">
                Please configure your TTS API keys in the .env file or use the browser fallback.
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                     {/* Language Selection */}
           <div className="space-y-4">
             <div className="flex items-center justify-between">
               <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
                 <Globe className="w-5 h-5" />
                 <span>Select Language</span>
               </h3>
               <div className="text-sm text-gray-500 dark:text-gray-400">
                 {selectedLanguage} - {INDIAN_LANGUAGES[selectedLanguage as keyof typeof INDIAN_LANGUAGES]?.nativeName}
               </div>
             </div>
            
                         <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
               {Object.keys(INDIAN_LANGUAGES).map((language) => {
                 const isSelected = selectedLanguage === language;
                 const langInfo = INDIAN_LANGUAGES[language as keyof typeof INDIAN_LANGUAGES];
                 
                 return (
                   <button
                     key={language}
                     onClick={() => handleLanguageChange(language)}
                     className={`p-3 rounded-lg border transition-all duration-200 transform hover:scale-105 ${
                       isSelected
                         ? 'border-purple-500 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 shadow-md'
                         : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/10'
                     }`}
                   >
                     <div className="text-sm font-medium">{language}</div>
                     <div className="text-xs text-gray-500 dark:text-gray-400">
                       {langInfo.nativeName}
                     </div>
                     {isSelected && (
                       <div className="mt-1 text-xs text-purple-600 dark:text-purple-400">
                         ✓ Selected
                       </div>
                     )}
                   </button>
                 );
               })}
             </div>
          </div>

          {/* TTS Provider Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">TTS Provider</h3>
            
            <div className="space-y-3">
              {(['google', 'azure', 'browser'] as const).map((provider) => (
                <div
                  key={provider}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedProvider === provider
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                  onClick={() => handleProviderChange(provider)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {provider.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium capitalize">{provider}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {getProviderStatus(provider)} {getProviderCost(provider)} per 1M chars
                        </div>
                      </div>
                    </div>
                    {selectedProvider === provider && (
                      <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Voice Controls */}
        <div className="bg-gray-50 dark:bg-slate-700 rounded-xl p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Voice Controls</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Speed Control */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Speed: {speed}x
              </label>
              <input
                type="range"
                min="0.25"
                max="4.0"
                step="0.25"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Pitch Control */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Pitch: {pitch}x
              </label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Volume Control */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Volume: {Math.round(volume * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

                 {/* Sample Text Display */}
         <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700 rounded-xl p-6 mt-6">
           <div className="flex items-center justify-between mb-3">
             <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">
               Sample Text in {selectedLanguage}
             </h3>
             <div className="text-sm bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 px-3 py-1 rounded-full">
               {INDIAN_LANGUAGES[selectedLanguage as keyof typeof INDIAN_LANGUAGES]?.nativeName}
             </div>
           </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-green-200 dark:border-green-600">
            <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
              {sampleTexts[selectedLanguage as keyof typeof sampleTexts] || 'Hello, how are you?'}
            </p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-center space-x-4 mt-6">
          <button
            onClick={handlePlayTTS}
            className={`px-8 py-4 rounded-full font-semibold text-white transition-all duration-200 ${
              isPlaying
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 inline mr-2" />
                Stop
              </>
            ) : (
              <>
                <Play className="w-5 h-5 inline mr-2" />
                Play in {selectedLanguage}
              </>
            )}
          </button>

          <button
            onClick={toggleMute}
            className={`p-4 rounded-full transition-all ${
              isMuted
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>

        {/* Instructions */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl p-4 mt-6">
          <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">💡 How to Use</h4>
          <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
            <li>• Select an Indian language from the grid above</li>
            <li>• Choose your preferred TTS provider (Google Cloud recommended)</li>
            <li>• Adjust speed, pitch, and volume as needed</li>
            <li>• Click "Play" to hear the text in your selected language</li>
            <li>• Configure API keys in .env file for best quality</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TTSDemo;
