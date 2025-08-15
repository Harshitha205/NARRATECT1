export interface Story {
    id: string;
    title: string;
    description: string;
    storyteller: string;
    originalLanguage: string;
    region: string;
    culturalContext: string;
    duration: number; // in seconds
    likes: number;
    playCount: number;
    rewardPoints: number;
    availableLanguages: string[];
    culturalNote?: string;
    genre: 'folktale' | 'legend' | 'personal' | 'historical' | 'educational' | 'spiritual';
    uploadedAt: string;
  }