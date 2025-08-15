import React, { useState, useEffect, useRef } from 'react';
import { Mic, Play, Pause, Square, Upload, Shield, Award, X, RotateCcw } from 'lucide-react';
import { transcribeWithAssemblyAI } from '../services/speechToText';
import { useStoryContext } from '../contexts/StoryContext';
import apiService, { StoryUploadData } from '../services/api';

interface RecordingModalProps {
  onClose: () => void;
}

const RecordingModal: React.FC<RecordingModalProps> = ({ onClose }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'record' | 'preview' | 'metadata' | 'consent'>('record');

  // Story metadata
  const [metadata, setMetadata] = useState({
    title: '',
    description: '',
    language: '',
    region: '',
    culturalContext: '',
    genre: 'folktale',
    allowTranslation: true,
    allowDataset: false,
    licenseType: 'creative-commons'
  });

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const audioUrlRef = useRef<string | null>(null);
  const { addStory } = useStoryContext();

  useEffect(() => {
    let interval: number;
    if (isRecording && !isPaused) {
      interval = window.setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  // Cleanup function to ensure we don't lose recording data
  useEffect(() => {
    return () => {
      // Cleanup when component unmounts
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      }
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    recordedChunksRef.current = []; // Clear previous chunks
    
    // Clear any previous recording data and URLs
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    
    // Stop any existing recording
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    
    navigator.mediaDevices.getUserMedia({ 
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        sampleRate: 44100
      } 
    })
      .then((stream) => {
        console.log('Got media stream:', stream);
        
        // Find supported MIME type
        let mimeType = 'audio/webm';
        if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
          mimeType = 'audio/webm;codecs=opus';
        } else if (MediaRecorder.isTypeSupported('audio/webm')) {
          mimeType = 'audio/webm';
        } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
          mimeType = 'audio/mp4';
        }
        
        console.log('Using MIME type:', mimeType);
        
        const recorder = new MediaRecorder(stream, { 
          mimeType,
          audioBitsPerSecond: 128000
        });
        mediaRecorderRef.current = recorder;
        
        recorder.ondataavailable = (e) => {
          console.log('Data available:', e.data.size, 'bytes, chunk:', recordedChunksRef.current.length + 1);
          if (e.data && e.data.size > 0) {
            recordedChunksRef.current.push(e.data);
          }
        };
        
        recorder.onstop = () => {
          console.log('Recording stopped, total chunks:', recordedChunksRef.current.length);
          if (recordedChunksRef.current.length > 0) {
            const blob = new Blob(recordedChunksRef.current, { type: mimeType });
            console.log('Created blob:', blob.size, 'bytes, type:', mimeType);
            
            if (audioUrlRef.current) {
              URL.revokeObjectURL(audioUrlRef.current);
            }
            audioUrlRef.current = URL.createObjectURL(blob);
            console.log('Audio URL created:', audioUrlRef.current);
            
            // Test the audio immediately to ensure it works
            const testAudio = new Audio(audioUrlRef.current);
            testAudio.volume = 0.1; // Low volume for testing
            
            testAudio.addEventListener('loadedmetadata', () => {
              console.log('✅ Audio loaded successfully! Duration:', testAudio.duration, 'seconds');
              console.log('✅ Audio URL is valid:', audioUrlRef.current);
            }, { once: true });
            
            testAudio.addEventListener('error', (e) => {
              console.error('❌ Audio loading failed:', e);
            }, { once: true });
            
            // Try to play a tiny bit to test
            testAudio.currentTime = 0;
            testAudio.play().then(() => {
              console.log('✅ Audio playback test successful!');
              setTimeout(() => testAudio.pause(), 100); // Stop after 100ms
            }).catch(err => {
              console.error('❌ Audio playback test failed:', err);
            });
          } else {
            console.error('No audio chunks recorded!');
          }
        };
        
        recorder.onerror = (e) => {
          console.error('MediaRecorder error:', e);
        };
        
        recorder.onstart = () => {
          console.log('Recording started with MIME type:', mimeType);
        };
        
        recorder.onpause = () => {
          console.log('Recording paused, chunks so far:', recordedChunksRef.current.length);
        };
        
        recorder.onresume = () => {
          console.log('Recording resumed, chunks so far:', recordedChunksRef.current.length);
        };
        
        // Start recording with smaller chunks for better reliability
        recorder.start(50); // Request data every 50ms for more frequent chunks
        console.log('Recording started');
      })
      .catch((err) => {
        console.error('Microphone permission error:', err);
        setIsRecording(false);
      });
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      console.log('Stopping recording, chunks:', recordedChunksRef.current.length);
      
      // Request final data before stopping
      if (rec.state === 'recording') {
        rec.requestData();
      }
      
      // Stop the recording
      rec.stop();
      rec.stream.getTracks().forEach((t) => t.stop());
      
      // Wait for the onstop event to complete and ensure all chunks are processed
      setTimeout(() => {
        console.log('Final chunks count after stop:', recordedChunksRef.current.length);
        
        if (recordedChunksRef.current.length > 0) {
          // Double-check that we have a valid blob
          const mimeType = rec.mimeType || 'audio/webm';
          const blob = new Blob(recordedChunksRef.current, { type: mimeType });
          
          if (blob.size > 0) {
            console.log('Valid blob created:', blob.size, 'bytes');
            setStep('preview');
          } else {
            console.error('Blob size is 0, recording failed');
            setStep('preview');
          }
        } else {
          console.error('No audio chunks recorded!');
          setStep('preview');
        }
      }, 200); // Increased timeout to ensure all events are processed
    } else {
      setStep('preview');
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    const rec = mediaRecorderRef.current;
    if (!rec) return;
    if (!isPaused) rec.pause();
    else rec.resume();
  };

  const handleUpload = async () => {
    setIsProcessing(true);
    try {
      // Create audio blob
      const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' });
      
      // For now, just add to local context since backend is not available
      const now = new Date().toISOString();
      const storyId = Math.random().toString(36).substring(2);
      
      addStory({
        id: storyId,
        title: metadata.title || 'Untitled Story',
        description: metadata.description || 'A cultural story shared by the community',
        storyteller: 'You',
        originalLanguage: metadata.language || 'English',
        region: metadata.region || 'Global',
        culturalContext: metadata.culturalContext || 'Community Shared',
        duration: recordingTime,
        likes: 0,
        playCount: 0,
        rewardPoints: 50,
        availableLanguages: [metadata.language || 'English', 'English'],
        culturalNote: undefined,
        genre: metadata.genre as any,
        uploadedAt: now,
      });

      // Try to upload to backend if available (optional)
      try {
        const storyData: StoryUploadData = {
          title: metadata.title || 'Untitled Story',
          description: metadata.description || 'A cultural story shared by the community',
          storyteller: 'You',
          originalLanguage: metadata.language || 'English',
          region: metadata.region || 'Global',
          culturalContext: metadata.culturalContext || 'Community Shared',
          genre: metadata.genre,
          allowTranslation: metadata.allowTranslation,
          allowDataset: metadata.allowDataset,
          licenseType: metadata.licenseType,
          audioBlob: blob
        };

        const response = await apiService.uploadStory(storyData);
        if (response.data) {
          console.log('Story also uploaded to backend:', response.data.storyId);
        }
      } catch (backendError) {
        console.log('Backend upload failed (continuing offline):', backendError);
      }

      setIsProcessing(false);
      onClose();
    } catch (e) {
      console.error('Upload failed:', e);
      setIsProcessing(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Progress Steps */}
        <div className="px-8 pt-8 pb-4">
          <div className="flex items-center justify-center space-x-4 mb-6">
            {['record', 'preview', 'metadata', 'consent'].map((stepName, index) => (
              <div key={stepName} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  step === stepName 
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30' 
                    : step === 'record' || (step === 'preview' && stepName === 'record') || (step === 'metadata' && ['record', 'preview'].includes(stepName)) || (step === 'consent' && ['record', 'preview', 'metadata'].includes(stepName))
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 dark:bg-slate-600 text-gray-500 dark:text-slate-400'
                }`}>
                  {step === stepName ? (
                    stepName === 'record' ? '🎙️' : 
                    stepName === 'preview' ? '🎵' : 
                    stepName === 'metadata' ? '📝' : '🤝'
                  ) : (
                    stepName === 'record' ? '1' : 
                    stepName === 'preview' ? '2' : 
                    stepName === 'metadata' ? '3' : '4'
                  )}
                </div>
                {index < 3 && (
                  <div className={`w-16 h-1 mx-2 transition-all duration-300 ${
                    step === 'record' || (step === 'preview' && stepName === 'record') || (step === 'metadata' && ['record', 'preview'].includes(stepName)) || (step === 'consent' && ['record', 'preview', 'metadata'].includes(stepName))
                      ? 'bg-green-500' 
                      : 'bg-gray-200 dark:bg-slate-600'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Step {['record', 'preview', 'metadata', 'consent'].indexOf(step) + 1} of 4
            </p>
          </div>
        </div>

        {/* Dynamic Header */}
        <div className="flex items-center justify-between px-8 pb-8 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center space-x-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ${
              step === 'record' ? 'bg-gradient-to-br from-orange-400 to-red-500 shadow-lg shadow-orange-500/30' :
              step === 'preview' ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/30' :
              step === 'metadata' ? 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30' :
              'bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/30'
            }`}>
              {step === 'record' && <Mic className="w-7 h-7 text-white" />}
              {step === 'preview' && <span className="text-white text-2xl">🎵</span>}
              {step === 'metadata' && <span className="text-white text-2xl">📝</span>}
              {step === 'consent' && <Shield className="w-7 h-7 text-white" />}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-slate-100 mb-1">
                {step === 'record' && 'Record Your Story'}
                {step === 'preview' && 'Preview Recording'}
                {step === 'metadata' && 'Story Details'}
                {step === 'consent' && 'Consent & Licensing'}
              </h2>
              <p className="text-gray-600 dark:text-slate-400 text-lg">
                {step === 'record' && '🎙️ Share your cultural heritage with the world'}
                {step === 'preview' && '🎧 Listen to your recording and make sure it sounds perfect'}
                {step === 'metadata' && '📚 Add details to help others discover your story'}
                {step === 'consent' && '🤝 Choose how your story can be shared and used'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600 transition-all duration-200 hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {step === 'record' && (
            <div className="space-y-8">
              {/* Recording Interface */}
              <div className="text-center">
                {/* Animated Recording Circle */}
                <div className="w-40 h-40 mx-auto mb-8 relative">
                  <div className={`w-full h-full rounded-full flex items-center justify-center transition-all duration-500 ${
                    isRecording && !isPaused
                      ? 'bg-gradient-to-br from-red-500 to-pink-600 shadow-2xl shadow-red-500/50' 
                      : isRecording && isPaused
                      ? 'bg-gradient-to-br from-yellow-500 to-orange-500 shadow-2xl shadow-yellow-500/50'
                      : 'bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700'
                  }`}>
                    <Mic className={`w-20 h-20 ${
                      isRecording ? 'text-white' : 'text-slate-600 dark:text-slate-300'
                    }`} />
                  </div>
                  
                  {/* Animated Rings */}
                  {isRecording && !isPaused && (
                    <>
                      <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping" />
                      <div className="absolute inset-0 rounded-full border-2 border-red-200 animate-pulse" style={{ animationDelay: '0.5s' }} />
                    </>
                  )}
                  
                  {/* Recording Status Indicator */}
                  {isRecording && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center animate-bounce">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>

                {/* Timer and Status */}
                <div className="mb-8">
                  <div className="text-6xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-100 dark:to-slate-300 mb-4">
                    {formatTime(recordingTime)}
                  </div>
                  <div className="text-xl text-slate-600 dark:text-slate-400 font-medium">
                    {!isRecording && '🎙️ Ready to capture your story'}
                    {isRecording && !isPaused && '🔴 Recording in progress...'}
                    {isRecording && isPaused && '⏸️ Recording paused'}
                  </div>
                </div>

                {/* Enhanced Controls */}
                <div className="flex justify-center space-x-6">
                  {!isRecording ? (
                    <button
                      onClick={startRecording}
                      className="group flex items-center space-x-3 px-10 py-5 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-full hover:from-red-600 hover:to-pink-700 transition-all duration-300 text-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <Mic className="w-5 h-5" />
                      </div>
                      <span>Start Recording</span>
                    </button>
                  ) : (
                    <div className="flex space-x-4">
                      <button
                        onClick={togglePause}
                        className="group flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                          {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                        </div>
                        <span>{isPaused ? 'Resume' : 'Pause'}</span>
                      </button>
                      
                      <button
                        onClick={stopRecording}
                        className="group flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-700 text-white rounded-full hover:from-slate-900 hover:to-slate-800 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                          <Square className="w-4 h-4" />
                        </div>
                        <span>Stop & Save</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Enhanced Tips */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-700 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">💡</span>
                  </div>
                  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">Recording Tips for Great Stories</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-blue-800 dark:text-blue-200">
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Find a quiet, comfortable environment</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Speak clearly and at a natural pace</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Include cultural context and traditions</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>Share personal experiences or family stories</span>
                  </div>
                </div>
              </div>

              {/* Debug Panel - Only show when recording */}
              {isRecording && (
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-700 rounded-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">🔧</span>
                    </div>
                    <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100">Recording Debug Info</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-amber-800 dark:text-amber-200 text-sm">
                    <div>
                      <div className="font-semibold">Chunks:</div>
                      <div className="text-lg">{recordedChunksRef.current.length}</div>
                    </div>
                    <div>
                      <div className="font-semibold">Total Size:</div>
                      <div className="text-lg">{Math.round(recordedChunksRef.current.reduce((sum, chunk) => sum + chunk.size, 0) / 1024)} KB</div>
                    </div>
                    <div>
                      <div className="font-semibold">Time:</div>
                      <div className="text-lg">{recordingTime}s</div>
                    </div>
                    <div>
                      <div className="font-semibold">Status:</div>
                      <div className="text-lg">{isPaused ? '⏸️ Paused' : '🔴 Recording'}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'preview' && (
            <div className="space-y-8">
              {/* Audio Preview Card */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl p-8 border border-slate-200 dark:border-slate-600">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xl">🎵</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Your Recording</h3>
                      <p className="text-slate-600 dark:text-slate-400">Duration: {formatTime(recordingTime)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                      {Math.round((recordedChunksRef.current.reduce((sum, chunk) => sum + chunk.size, 0) / 1024))} KB
                    </div>
                    <div className="text-sm text-slate-500">Audio Size</div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {audioUrlRef.current ? (
                    <div>
                      {/* Enhanced Audio Player */}
                      <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-lg">
                        <div className="mb-4">
                          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            Audio URL: {audioUrlRef.current ? '✅ Valid' : '❌ Missing'}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            Chunks: {recordedChunksRef.current.length} | Size: {Math.round((recordedChunksRef.current.reduce((sum, chunk) => sum + chunk.size, 0) / 1024))} KB
                          </div>
                        </div>
                        
                        <audio 
                          controls 
                          className="w-full" 
                          src={audioUrlRef.current}
                          onLoadedMetadata={() => console.log('✅ Audio metadata loaded successfully')}
                          onError={(e) => console.error('❌ Audio error:', e)}
                          onPlay={() => console.log('🎵 Audio started playing')}
                          onPause={() => console.log('⏸️ Audio paused')}
                          onEnded={() => console.log('🏁 Audio finished playing')}
                        />
                        
                        {/* Quick Test Button */}
                        <button
                          onClick={() => {
                            if (audioUrlRef.current) {
                              const testAudio = new Audio(audioUrlRef.current);
                              testAudio.volume = 0.3;
                              testAudio.play().then(() => {
                                console.log('✅ Quick test successful!');
                              }).catch(err => {
                                console.error('❌ Quick test failed:', err);
                              });
                            }
                          }}
                          className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                          🎵 Quick Test Audio
                        </button>
                      </div>
                      
                      {/* Recording Stats */}
                      <div className="grid grid-cols-3 gap-4 mt-6">
                        <div className="text-center p-4 bg-white dark:bg-slate-900 rounded-lg">
                          <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{formatTime(recordingTime)}</div>
                          <div className="text-sm text-slate-500">Duration</div>
                        </div>
                        <div className="text-center p-4 bg-white dark:bg-slate-900 rounded-lg">
                          <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{recordedChunksRef.current.length}</div>
                          <div className="text-sm text-slate-500">Chunks</div>
                        </div>
                        <div className="text-center p-4 bg-white dark:bg-slate-900 rounded-lg">
                          <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                            {Math.round((recordedChunksRef.current.reduce((sum, chunk) => sum + chunk.size, 0) / 1024))} KB
                          </div>
                          <div className="text-sm text-slate-500">Size</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-red-500 text-2xl">⚠️</span>
                      </div>
                      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">No Audio Recorded</h3>
                      <p className="text-slate-600 dark:text-slate-400">Please try recording again to continue.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('record')}
                  className="flex-1 py-4 px-6 border-2 border-slate-300 dark:border-slate-600 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-200 font-semibold text-slate-700 dark:text-slate-300"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <RotateCcw className="w-5 h-5" />
                    <span>Re-record</span>
                  </div>
                </button>
                <button
                  onClick={() => setStep('metadata')}
                  className="flex-1 py-4 px-6 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span>Continue to Story Details</span>
                    <span>→</span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 'metadata' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Story Title *
                  </label>
                  <input
                    type="text"
                    value={metadata.title}
                    onChange={(e) => setMetadata({...metadata, title: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    placeholder="Enter a title for your story"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Original Language *
                  </label>
                  <input
                    type="text"
                    value={metadata.language}
                    onChange={(e) => setMetadata({...metadata, language: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    placeholder="e.g., Quechua, Swahili, Cherokee"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Region/Community
                  </label>
                  <input
                    type="text"
                    value={metadata.region}
                    onChange={(e) => setMetadata({...metadata, region: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    placeholder="e.g., Andes Mountains, Kenya"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Genre
                  </label>
                  <select
                    value={metadata.genre}
                    onChange={(e) => setMetadata({...metadata, genre: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="folktale">Folktale</option>
                    <option value="legend">Legend</option>
                    <option value="personal">Personal Story</option>
                    <option value="historical">Historical</option>
                    <option value="educational">Educational</option>
                    <option value="spiritual">Spiritual</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Story Description
                </label>
                <textarea
                  value={metadata.description}
                  onChange={(e) => setMetadata({...metadata, description: e.target.value})}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="Provide a brief description of your story..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cultural Context
                </label>
                <textarea
                  value={metadata.culturalContext}
                  onChange={(e) => setMetadata({...metadata, culturalContext: e.target.value})}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="Share any cultural significance, traditions, or context..."
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('preview')}
                  className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('consent')}
                  className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 'consent' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Cultural Heritage Protection
                </h3>
                <p className="text-blue-800 text-sm">
                  We respect your cultural heritage and intellectual property rights. 
                  Please review and select your preferences below.
                </p>
              </div>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={metadata.allowTranslation}
                      onChange={(e) => setMetadata({...metadata, allowTranslation: e.target.checked})}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-gray-800">Allow Translation</p>
                      <p className="text-sm text-gray-600">
                        Permit AI-powered translation into other languages while preserving cultural nuance.
                      </p>
                    </div>
                  </label>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={metadata.allowDataset}
                      onChange={(e) => setMetadata({...metadata, allowDataset: e.target.checked})}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-gray-800">Include in AI Training Dataset</p>
                      <p className="text-sm text-gray-600">
                        Help preserve your language by contributing to AI models for low-resource languages.
                        Your attribution will be maintained.
                      </p>
                    </div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    License Type
                  </label>
                  <select
                    value={metadata.licenseType}
                    onChange={(e) => setMetadata({...metadata, licenseType: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="creative-commons">Creative Commons (CC BY-SA)</option>
                    <option value="attribution">Attribution Required</option>
                    <option value="personal">Personal Use Only</option>
                    <option value="community">Community Access Only</option>
                  </select>
                </div>
              </div>

              {/* Rewards Preview */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-5 h-5 text-green-600" />
                  <p className="font-medium text-green-900">Estimated Rewards</p>
                </div>
                <div className="text-green-800 text-sm space-y-1">
                  <p>• Base upload: 50 points</p>
                  <p>• Translation consent: +25 points</p>
                  <p>• Dataset contribution: +75 points</p>
                  <p className="font-semibold">Total: {50 + (metadata.allowTranslation ? 25 : 0) + (metadata.allowDataset ? 75 : 0)} points</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('metadata')}
                  className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleUpload}
                  disabled={isProcessing}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      <span>Upload Story</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecordingModal;