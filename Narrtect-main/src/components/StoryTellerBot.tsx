import React, { useState } from 'react';
import { Bot, Sparkles, Wand2, Download, Volume2, Languages, Palette, Users, BookOpen } from 'lucide-react';

interface GeneratedStory {
  title: string;
  content: string;
  audioUrl: string | null;
  metadata: {
    wordCount: number;
    readingTime: string;
    theme: string;
    moralLesson: string;
  };
}

const StorytellerBot: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [preferences, setPreferences] = useState({
    language: 'English',
    genre: 'adventure',
    ageGroup: '5-8',
    characters: '',
    setting: '',
    theme: '',
    length: 'medium'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState<GeneratedStory | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate AI story generation
    setTimeout(() => {
      setGeneratedStory({
        title: "The Rainbow Bridge Adventure",
        content: `Once upon a time, in a magical village nestled between rolling hills and sparkling rivers, there lived a curious young explorer named Maya. Maya had always wondered what lay beyond the colorful rainbow that appeared after every storm.

One sunny morning after a gentle rain, the most beautiful rainbow Maya had ever seen stretched across the sky. This rainbow was different – it seemed to shimmer and dance, almost as if it were calling to her.

As Maya approached the base of the rainbow, she discovered something extraordinary: the rainbow had formed a bridge! A bridge made of pure light and color, stretching high into the clouds.

With excitement in her heart, Maya stepped onto the red band of the rainbow bridge. To her amazement, it felt solid beneath her feet! She walked from red to orange, then to yellow, each color filling her with a different wonderful feeling.

On the green section, she met a wise old turtle who taught her about nature's secrets. On the blue section, she danced with playful birds who showed her the joy of friendship. On the indigo section, she discovered her own inner strength, and on the violet section, she learned the power of kindness.

When Maya reached the end of the rainbow, she found herself in a beautiful cloud castle where the Rainbow Keeper lived. The Rainbow Keeper was impressed by Maya's courage and pure heart, and granted her a special gift: the ability to create rainbow bridges whenever someone needed hope or adventure.

Maya returned to her village, but now whenever storm clouds gathered and children felt scared or sad, she would create a rainbow bridge to remind them that after every storm comes beauty, hope, and new adventures.

And they all lived colorfully ever after!`,
        audioUrl: null,
        metadata: {
          wordCount: 267,
          readingTime: '2-3 minutes',
          theme: 'Adventure and Hope',
          moralLesson: 'Courage and kindness lead to wonderful discoveries'
        }
      });
      setIsGenerating(false);
    }, 3000);
  };

  const genres = [
    'adventure', 'fairy-tale', 'mystery', 'friendship', 'family', 
    'animals', 'fantasy', 'educational', 'bedtime', 'cultural'
  ];

  const languages = [
    'English', 'Spanish', 'French', 'German', 'Portuguese', 'Italian',
    'Mandarin', 'Arabic', 'Hindi', 'Japanese', 'Korean', 'Russian'
  ];

  const ageGroups = ['3-5', '5-8', '8-12', '12+'];
  const lengths = ['short', 'medium', 'long'];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Bot className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">AI Story Creator</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Create personalized stories for children in any language! Share your ideas and watch them come to life 
          with our AI storyteller that understands cultural nuance and creates engaging narratives.
        </p>
      </div>

      {!generatedStory ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Story Preferences */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <Palette className="w-6 h-6 mr-2 text-purple-500" />
              Story Preferences
            </h2>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                  <select
                    value={preferences.language}
                    onChange={(e) => setPreferences({...preferences, language: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                  >
                    {languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age Group</label>
                  <select
                    value={preferences.ageGroup}
                    onChange={(e) => setPreferences({...preferences, ageGroup: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                  >
                    {ageGroups.map(age => (
                      <option key={age} value={age}>{age} years</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
                <div className="grid grid-cols-2 gap-2">
                  {genres.map(genre => (
                    <button
                      key={genre}
                      onClick={() => setPreferences({...preferences, genre})}
                      className={`p-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                        preferences.genre === genre
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-purple-100'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Story Length</label>
                <div className="flex space-x-2">
                  {lengths.map(length => (
                    <button
                      key={length}
                      onClick={() => setPreferences({...preferences, length})}
                      className={`flex-1 p-3 rounded-lg text-sm font-medium transition-colors capitalize ${
                        preferences.length === length
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-purple-100'
                      }`}
                    >
                      {length}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Story Ideas Input */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <Wand2 className="w-6 h-6 mr-2 text-purple-500" />
              Story Ideas
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Characters</label>
                <input
                  type="text"
                  value={preferences.characters}
                  onChange={(e) => setPreferences({...preferences, characters: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                  placeholder="e.g., brave princess, talking animal, magical creature"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Setting</label>
                <input
                  type="text"
                  value={preferences.setting}
                  onChange={(e) => setPreferences({...preferences, setting: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                  placeholder="e.g., enchanted forest, underwater kingdom, space station"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Theme or Lesson</label>
                <input
                  type="text"
                  value={preferences.theme}
                  onChange={(e) => setPreferences({...preferences, theme: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                  placeholder="e.g., importance of friendship, being brave, helping others"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Ideas</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400"
                  placeholder="Share any specific ideas, cultural elements, or special requests for your story..."
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-lg font-medium"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
                    <span>Creating Your Story...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6" />
                    <span>Generate Story</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Generated Story Display */
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{generatedStory.title}</h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <BookOpen className="w-4 h-4 mr-1" />
                    {generatedStory.metadata.readingTime}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {preferences.ageGroup} years
                  </span>
                  <span className="flex items-center">
                    <Languages className="w-4 h-4 mr-1" />
                    {preferences.language}
                  </span>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  <Volume2 className="w-5 h-5" />
                </button>
                <button className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="prose prose-lg max-w-none">
              {generatedStory.content.split('\n\n').map((paragraph: string, index: number) => (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Story Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p><span className="font-medium">Theme:</span> {generatedStory.metadata.theme}</p>
                  <p><span className="font-medium">Word Count:</span> {generatedStory.metadata.wordCount}</p>
                </div>
                <div>
                  <p><span className="font-medium">Moral Lesson:</span> {generatedStory.metadata.moralLesson}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex space-x-4">
              <button
                onClick={() => setGeneratedStory(null)}
                className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Generate Another
              </button>
              <button className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                Share Story
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 text-center">
          <Languages className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-800 mb-2">Multi-Language</h3>
          <p className="text-sm text-gray-600">Stories generated in 12+ languages with cultural sensitivity</p>
        </div>
        
        <div className="bg-white rounded-lg p-6 text-center">
          <Volume2 className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-800 mb-2">Audio Narration</h3>
          <p className="text-sm text-gray-600">High-quality text-to-speech in native pronunciation</p>
        </div>
        
        <div className="bg-white rounded-lg p-6 text-center">
          <Sparkles className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-800 mb-2">Personalized</h3>
          <p className="text-sm text-gray-600">Every story is unique, tailored to your preferences</p>
        </div>
      </div>
    </div>
  );
};

export default StorytellerBot;