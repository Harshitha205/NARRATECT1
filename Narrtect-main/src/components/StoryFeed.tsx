import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Clock, Languages, Grid2X2, Rows2 } from 'lucide-react';
import { useStoryContext } from '../contexts/StoryContext';
import StoryCard from './StoryCard';
import StoryDetailModal from './StoryDetailModal';
import LanguageFilter from './LanguageFilter';
import RewardsBanner from './RewardsBanner';
import apiService, { Story } from '../services/api';

const StoryFeed: React.FC = () => {
  const { stories, filters } = useStoryContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'cards'>('cards');
  const [backendStories, setBackendStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch stories from backend (optional for now)
  useEffect(() => {
    const fetchStories = async () => {
      try {
        setLoading(true);
        const response = await apiService.getStories({
          language: filters.language,
          region: filters.region,
          search: searchTerm
        });
        
        if (response.data) {
          setBackendStories(response.data.stories);
        } else if (response.error) {
          // Don't show error for now, just log it
          console.log('Backend not available:', response.error);
        }
      } catch (err) {
        // Don't show error for now, just log it
        console.log('Backend connection failed:', err);
      } finally {
        setLoading(false);
      }
    };

    // Only try to fetch if we want to connect to backend
    // For now, skip this to avoid errors
    // fetchStories();
    setLoading(false);
  }, [filters.language, filters.region, searchTerm]);

  // Combine backend stories with local stories for now
  const allStories = [...stories, ...backendStories];
  
  const filteredStories = allStories.filter(story => {
    if (searchTerm && !story.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !story.originalLanguage.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (filters.language && story.originalLanguage !== filters.language) {
      return false;
    }
    if (filters.region && story.region !== filters.region) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Rewards Banner */}
      <RewardsBanner />

      {/* Search and Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search stories, languages, or regions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-6 py-3 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>

          {/* View toggles */}
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-2 rounded-lg border ${viewMode==='cards' ? 'bg-sky-50 border-sky-300 text-sky-700' : 'border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300'}`}
              title="Cards"
            >
              <Grid2X2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-lg border ${viewMode==='list' ? 'bg-sky-50 border-sky-300 text-sky-700' : 'border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300'}`}
              title="List"
            >
              <Rows2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="border-t pt-4 mt-4">
            <LanguageFilter />
          </div>
        )}

        {/* Statistics */}
        <div className="flex flex-wrap gap-6 text-sm text-gray-600 dark:text-slate-300 mt-4">
          <div className="flex items-center space-x-2">
            <Languages className="w-4 h-4" />
            <span>{new Set(stories.map(s => s.originalLanguage)).size} Languages</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>{new Set(stories.map(s => s.region)).size} Regions</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{filteredStories.length} Stories Available</span>
          </div>
        </div>
      </div>

      {/* Welcome Message when no stories */}
      {!loading && filteredStories.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="text-white text-3xl">🎭</div>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Welcome to Narrtect!</h3>
          <p className="text-gray-600 mb-4">Start sharing your cultural stories with the world.</p>
          <p className="text-sm text-gray-500">Record your first story to get started!</p>
        </div>
      )}

      {/* Story Grid */}
      {!loading && !error && (
        <>
          {viewMode === 'list' ? (
            <div className="space-y-4">
              {filteredStories.map((story) => (
                <StoryCard key={story._id || story.id} story={story} onOpen={setSelectedStory} variant="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStories.map((story) => (
                <StoryCard key={story._id || story.id} story={story} onOpen={setSelectedStory} variant="grid" />
              ))}
            </div>
          )}
        </>
      )}

      {filteredStories.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-orange-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No Stories Found</h3>
          <p className="text-gray-600">Try adjusting your search or filters to discover more stories.</p>
        </div>
      )}
      {selectedStory && (
        <StoryDetailModal story={selectedStory} onClose={() => setSelectedStory(null)} />
      )}
    </div>
  );
};

export default StoryFeed;