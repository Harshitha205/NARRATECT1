import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Heart, Share2, Globe, MapPin, Clock, Volume2, Award, Users, VolumeX, Volume1 } from 'lucide-react';
import { Story } from '../types/Story';
import apiService from '../services/api';

interface StoryCardProps {
  story: Story;
  onOpen?: (story: Story) => void;
  variant?: 'grid' | 'list';
}

const StoryCard: React.FC<StoryCardProps> = ({ story, onOpen, variant = 'grid' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    // Try to detect user's preferred language from browser
    const userLang = navigator.language.split('-')[0];
    const availableLangs = story.availableLanguages.map(lang => lang.toLowerCase());
    
    // Check if user's language is available
    if (availableLangs.includes(userLang)) {
      return story.availableLanguages.find(lang => 
        lang.toLowerCase() === userLang
      ) || story.originalLanguage;
    }
    
    // Fallback to English if available, otherwise original language
    if (availableLangs.includes('english')) {
      return 'English';
    }
    
    return story.originalLanguage;
  });
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isTextToSpeech, setIsTextToSpeech] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Cleanup text-to-speech on unmount
  useEffect(() => {
    return () => {
      if (speechRef.current) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Text-to-Speech functionality
  const startTextToSpeech = () => {
    if (speechRef.current) {
      window.speechSynthesis.cancel();
    }

    const text = story.description;
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language based on selected language
    const languageMap: { [key: string]: string } = {
      'English': 'en-US',
      'Spanish': 'es-ES',
      'French': 'fr-FR',
      'German': 'de-DE',
      'Italian': 'it-IT',
      'Portuguese': 'pt-BR',
      'Russian': 'ru-RU',
      'Japanese': 'ja-JP',
      'Korean': 'ko-KR',
      'Chinese': 'zh-CN',
      'Hindi': 'hi-IN',
      'Arabic': 'ar-SA',
      'Turkish': 'tr-TR',
      'Dutch': 'nl-NL',
      'Swedish': 'sv-SE',
      'Norwegian': 'no-NO',
      'Danish': 'da-DK',
      'Finnish': 'fi-FI',
      'Polish': 'pl-PL',
      'Czech': 'cs-CZ',
      'Hungarian': 'hu-HU',
      'Romanian': 'ro-RO',
      'Bulgarian': 'bg-BG',
      'Greek': 'el-GR',
      'Hebrew': 'he-IL',
      'Thai': 'th-TH',
      'Vietnamese': 'vi-VN',
      'Indonesian': 'id-ID',
      'Malay': 'ms-MY',
      'Filipino': 'tl-PH'
    };

    utterance.lang = languageMap[selectedLanguage] || 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = isMuted ? 0 : 1;

    utterance.onstart = () => {
      setIsTextToSpeech(true);
      setIsPlaying(true);
    };

    utterance.onend = () => {
      setIsTextToSpeech(false);
      setIsPlaying(false);
    };

    utterance.onerror = () => {
      setIsTextToSpeech(false);
      setIsPlaying(false);
    };

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopTextToSpeech = () => {
    if (speechRef.current) {
      window.speechSynthesis.cancel();
      setIsTextToSpeech(false);
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (speechRef.current) {
      speechRef.current.volume = !isMuted ? 0 : 1;
    }
  };

  const handlePlayPause = () => {
    // Check if we have audio file or should use text-to-speech
    if (story.audioUrl && story.audioUrl !== '') {
      // Use actual audio file
      if (!audioRef.current) return;

      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      // Use text-to-speech
      if (isTextToSpeech) {
        stopTextToSpeech();
      } else {
        startTextToSpeech();
      }
    }
  };

  const handleLike = async () => {
    try {
      const response = await apiService.likeStory(story._id);
      if (response.data) {
        setIsLiked(!isLiked);
        // Update the story object with new like count
        story.likes = response.data.likes;
      }
    } catch (error) {
      console.error('Failed to like story:', error);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={() => onOpen?.(story)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen?.(story); }}
    >
      {/* Header */}
      <div className={variant === 'list' ? 'p-4 pb-3' : 'p-6 pb-4'}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className={variant === 'list' ? 'text-base font-semibold text-gray-800 dark:text-slate-100 mb-1 line-clamp-1' : 'text-lg font-semibold text-gray-800 dark:text-slate-100 mb-2 line-clamp-2'}>
              {story.title}
            </h3>
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-slate-300">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{story.region}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{formatDuration(story.duration)}</span>
              </div>
            </div>
          </div>
          
          {/* Language Badge */}
          <div className="bg-gradient-to-r from-sky-500 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-medium">
            {story.originalLanguage}
          </div>
        </div>

        {/* Storyteller Info */}
        <div className={variant === 'list' ? 'flex items-center space-x-3 mb-3' : 'flex items-center space-x-3 mb-4'}>
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {story.storyteller.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-800 dark:text-slate-100">{story.storyteller}</p>
            <div className="flex items-center space-x-2 text-xs text-gray-600 dark:text-slate-300">
              <Users className="w-3 h-3" />
              <span>{story.culturalContext}</span>
            </div>
          </div>
        </div>

        {/* Story Description */}
        <p className={variant === 'list' ? 'text-gray-600 dark:text-slate-300 text-sm line-clamp-1 mb-3' : 'text-gray-600 dark:text-slate-300 text-sm line-clamp-2 mb-4'}>
          {story.description}
        </p>
      </div>

      {/* Language Selector */}
      <div className={variant === 'list' ? 'px-4 pb-3' : 'px-6 pb-4'}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-slate-200">Listen in:</span>
          </div>
          <div className="text-xs text-gray-500 dark:text-slate-400">
            {story.audioUrl && story.audioUrl !== '' ? '🎵 Audio File' : '🗣️ Text-to-Speech'}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {story.availableLanguages.map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setSelectedLanguage(lang);
                // Stop current playback when changing language
                if (isPlaying) {
                  if (story.audioUrl && story.audioUrl !== '') {
                    if (audioRef.current) audioRef.current.pause();
                  } else {
                    stopTextToSpeech();
                  }
                  setIsPlaying(false);
                }
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                selectedLanguage === lang
                  ? 'bg-sky-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-sky-100 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={story.audioUrl ? apiService.getAudioUrl(story.audioUrl) : undefined}
        preload="metadata"
        onError={(e) => console.error('Audio error:', e)}
      />

      {/* Audio Controls */}
      <div className={variant === 'list' ? 'px-4 pb-3' : 'px-6 pb-4'}>
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => { e.stopPropagation(); handlePlayPause(); }}
            className="w-9 h-9 bg-gradient-to-r from-sky-500 to-indigo-600 text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-200 hover:scale-105"
            title={story.audioUrl && story.audioUrl !== '' ? 'Play Audio' : `Listen in ${selectedLanguage}`}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-5 h-5 ml-1" />
            )}
          </button>
          
          {/* Language Indicator */}
          <div className="text-xs text-gray-600 dark:text-slate-400 px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded">
            {story.audioUrl && story.audioUrl !== '' ? '🎵' : '🗣️'} {selectedLanguage}
          </div>
          
          {/* Audio Progress Bar */}
          <div className="flex-1 bg-gray-200 dark:bg-slate-700 rounded-full h-1.5 relative">
            <div 
              className="bg-gradient-to-r from-sky-500 to-indigo-600 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
            />
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={(e) => {
                if (audioRef.current) {
                  const time = parseFloat(e.target.value);
                  audioRef.current.currentTime = time;
                  setCurrentTime(time);
                }
              }}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          <div className="text-xs text-gray-500 min-w-[40px] text-right">
            {duration > 0 ? `${Math.floor(currentTime / 60)}:${(currentTime % 60).toFixed(0).padStart(2, '0')}` : '0:00'}
          </div>

          <button 
            onClick={toggleMute}
            className="p-2 text-gray-600 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400 transition-colors"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume1 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Footer Actions */}
      <div className={variant === 'list' ? 'px-4 py-3 bg-gray-50 dark:bg-slate-900/30 border-t border-gray-100 dark:border-slate-700' : 'px-6 py-4 bg-gray-50 border-t'}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={(e) => { e.stopPropagation(); handleLike(); }}
              className={`flex items-center space-x-2 text-sm transition-colors ${
                isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span>{story.likes + (isLiked ? 1 : 0)}</span>
            </button>
            
            <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-orange-500 transition-colors">
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>

          <div className="flex items-center space-x-2 text-sm text-sky-600 dark:text-sky-400">
            <Award className="w-4 h-4" />
            <span className="font-medium">+{story.rewardPoints} points</span>
          </div>
        </div>

        {story.culturalNote && (
          <div className="mt-3 p-3 bg-sky-50 dark:bg-slate-700 border border-sky-200 dark:border-slate-600 rounded-lg">
            <p className="text-xs text-sky-800 dark:text-slate-200">
              <strong>Cultural Note:</strong> {story.culturalNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryCard;