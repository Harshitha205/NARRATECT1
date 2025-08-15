import React, { createContext, useContext, useState } from 'react';
import { Story } from '../types/Story';

interface StoryFilters {
  language?: string;
  region?: string;
  genre?: string;
}

interface StoryContextType {
  stories: Story[];
  filters: StoryFilters;
  updateFilters: (filters: Partial<StoryFilters>) => void;
  addStory: (story: Story) => void;
}

const StoryContext = createContext<StoryContextType | undefined>(undefined);

const mockStories: Story[] = [
  {
    id: '1',
    title: 'The Legend of the Rainbow Serpent',
    description: 'An ancient Dreamtime story about the creation of rivers and valleys, passed down through generations in the Aboriginal community.',
    storyteller: 'Elder Mary Napurrula',
    originalLanguage: 'Arrernte',
    region: 'Central Australia',
    culturalContext: 'Aboriginal Australian',
    duration: 420,
    likes: 234,
    playCount: 1567,
    rewardPoints: 150,
    availableLanguages: ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 'Japanese', 'Korean', 'Chinese', 'Hindi', 'Arabic'],
    culturalNote: 'This story is shared with permission from the local Aboriginal community and represents important creation mythology.',
    genre: 'legend',
    uploadedAt: '2024-12-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'The Wise Grandmother and the Magic Beans',
    description: 'A traditional tale from the Quechua people about sharing wisdom and the importance of community cooperation.',
    storyteller: 'Abuela Rosa Condori',
    originalLanguage: 'Quechua',
    region: 'Andes Mountains, Peru',
    culturalContext: 'Indigenous Quechua',
    duration: 360,
    likes: 189,
    playCount: 2341,
    rewardPoints: 175,
    availableLanguages: ['English', 'Spanish', 'Portuguese', 'French', 'Italian', 'German', 'Dutch', 'Swedish', 'Norwegian', 'Danish', 'Finnish'],
    culturalNote: 'This story teaches traditional values of reciprocity (ayni) central to Andean culture.',
    genre: 'folktale',
    uploadedAt: '2024-12-14T15:45:00Z'
  },
  {
    id: '3',
    title: 'The Dancing Crane and the Patient Fisherman',
    description: 'A beautiful story about patience, respect for nature, and finding harmony between humans and wildlife.',
    storyteller: 'Grandmother Keiko Tanaka',
    originalLanguage: 'Japanese',
    region: 'Hokkaido, Japan',
    culturalContext: 'Traditional Japanese',
    duration: 540,
    likes: 312,
    playCount: 1876,
    rewardPoints: 200,
    availableLanguages: ['English', 'Japanese', 'Korean', 'Chinese', 'Thai', 'Vietnamese', 'Indonesian', 'Malay', 'Filipino', 'Hindi', 'Bengali', 'Urdu'],
    culturalNote: 'Reflects the Japanese concept of wa (harmony) and connection with nature.',
    genre: 'folktale',
    uploadedAt: '2024-12-13T08:20:00Z'
  },
  {
    id: '4',
    title: 'Why the Lion Became King of the Jungle',
    description: 'An entertaining story that explains how different animals got their roles, told with humor and wisdom.',
    storyteller: 'Kojo Asante',
    originalLanguage: 'Twi',
    region: 'Ghana, West Africa',
    culturalContext: 'Akan Culture',
    duration: 300,
    likes: 156,
    playCount: 987,
    rewardPoints: 125,
    availableLanguages: ['English', 'French', 'Swahili', 'Arabic', 'Turkish', 'Hebrew', 'Persian', 'Urdu', 'Hindi', 'Bengali', 'Tamil', 'Telugu'],
    culturalNote: 'Part of Anansi storytelling tradition that teaches life lessons through animal characters.',
    genre: 'folktale',
    uploadedAt: '2024-12-12T19:30:00Z'
  },
  {
    id: '5',
    title: 'The Northern Lights and the Brave Hunter',
    description: 'A mystical tale explaining the aurora borealis and the journey of a young Inuit hunter seeking his destiny.',
    storyteller: 'Elder Nukka Kanguq',
    originalLanguage: 'Inuktitut',
    region: 'Nunavut, Canada',
    culturalContext: 'Inuit Traditional',
    duration: 480,
    likes: 278,
    playCount: 1432,
    rewardPoints: 180,
    availableLanguages: ['English', 'French', 'Danish', 'Swedish', 'Norwegian', 'Finnish', 'Icelandic', 'Dutch', 'German', 'Polish', 'Czech', 'Hungarian'],
    culturalNote: 'Sacred story that connects the Inuit people to the Arctic landscape and celestial phenomena.',
    genre: 'legend',
    uploadedAt: '2024-12-11T12:15:00Z'
  },
  {
    id: '6',
    title: 'The Maori Princess and the Singing Whale',
    description: 'A story of connection between the Maori people and the ocean, featuring a princess who could communicate with sea creatures.',
    storyteller: 'Kuia Mere Williams',
    originalLanguage: 'Te Reo Māori',
    region: 'New Zealand',
    culturalContext: 'Māori',
    duration: 390,
    likes: 203,
    playCount: 1654,
    rewardPoints: 165,
    availableLanguages: ['English', 'Maori', 'Samoan', 'Tongan', 'Fijian', 'Hawaiian', 'Tahitian', 'Filipino', 'Indonesian', 'Malay', 'Vietnamese', 'Thai'],
    culturalNote: 'Reflects the deep spiritual connection between Māori culture and the ocean (moana).',
    genre: 'legend',
    uploadedAt: '2024-12-10T16:40:00Z'
  },
  {
    id: '7',
    title: 'The Rainbow Bridge Adventure',
    description: 'Once upon a time, in a magical village nestled between rolling hills and sparkling rivers, there lived a curious young explorer named Maya. Maya had always wondered what lay beyond the colorful rainbow that appeared after every storm. One sunny morning after a gentle rain, the most beautiful rainbow Maya had ever seen stretched across the sky. This rainbow was different – it seemed to shimmer and dance, almost as if it were calling to her. As Maya approached the base of the rainbow, she discovered something extraordinary: the rainbow had formed a bridge! A bridge made of pure light and color, stretching high into the clouds. With excitement in her heart, Maya stepped onto the red band of the rainbow bridge. To her amazement, it felt solid beneath her feet! She walked from red to orange, then to yellow, each color filling her with a different wonderful feeling. On the green section, she met a wise old turtle who taught her about nature\'s secrets. On the blue section, she danced with playful birds who showed her the joy of friendship. On the indigo section, she discovered her own inner strength.',
    storyteller: 'Storyteller Maya',
    originalLanguage: 'English',
    region: 'Global',
    culturalContext: 'Universal Children\'s Story',
    duration: 180,
    likes: 89,
    playCount: 654,
    rewardPoints: 100,
    availableLanguages: ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 'Japanese', 'Korean', 'Chinese', 'Hindi', 'Arabic', 'Turkish', 'Dutch', 'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Polish', 'Czech', 'Hungarian', 'Romanian', 'Bulgarian', 'Greek', 'Hebrew', 'Thai', 'Vietnamese', 'Indonesian', 'Malay', 'Filipino'],
    culturalNote: 'A universal story that teaches children about colors, friendship, and discovering their inner strength.',
    genre: 'folktale',
    uploadedAt: '2024-12-09T14:20:00Z'
  },
  {
    id: '8',
    title: 'The Little Seed\'s Journey',
    description: 'In a beautiful garden, there lived a tiny seed who dreamed of growing into a magnificent tree. All the other seeds around her were content to stay in the warm soil, but this little seed had big dreams. One day, a gentle breeze whispered to the seed, "Come with me, little one. I\'ll show you the world!" The seed was scared but excited. She took a deep breath and let the wind carry her away. She flew over mountains and valleys, across rivers and oceans, seeing places she had never imagined. Along the way, she met other seeds who shared their stories and wisdom. Finally, the wind gently placed her in a perfect spot where she could grow. Years later, she became a beautiful tree that provided shade, fruit, and shelter for many creatures. The little seed learned that sometimes the scariest journeys lead to the most beautiful destinations.',
    storyteller: 'Nature Teacher Sarah',
    originalLanguage: 'English',
    region: 'Global',
    culturalContext: 'Environmental Education',
    duration: 150,
    likes: 67,
    playCount: 432,
    rewardPoints: 75,
    availableLanguages: ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 'Japanese', 'Korean', 'Chinese', 'Hindi', 'Arabic', 'Turkish', 'Dutch', 'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Polish', 'Czech', 'Hungarian', 'Romanian', 'Bulgarian', 'Greek', 'Hebrew', 'Thai', 'Vietnamese', 'Indonesian', 'Malay', 'Filipino'],
    culturalNote: 'An environmental story that teaches children about growth, courage, and the importance of nature.',
    genre: 'educational',
    uploadedAt: '2024-12-08T11:15:00Z'
  }
];

export const StoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stories, setStories] = useState<Story[]>(mockStories);
  const [filters, setFilters] = useState<StoryFilters>({});

  const updateFilters = (newFilters: Partial<StoryFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const addStory = (story: Story) => {
    setStories(prev => [story, ...prev]);
  };

  return (
    <StoryContext.Provider value={{
      stories,
      filters,
      updateFilters,
      addStory
    }}>
      {children}
    </StoryContext.Provider>
  );
};

export const useStoryContext = () => {
  const context = useContext(StoryContext);
  if (!context) {
    throw new Error('useStoryContext must be used within a StoryProvider');
  }
  return context;
};