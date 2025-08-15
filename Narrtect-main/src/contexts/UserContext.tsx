import React, { createContext, useContext, useState } from 'react';
import { Mic, Headphones, Star, Heart } from 'lucide-react';

interface User {
  id: string;
  name: string;
  culturalBackground: string;
  location: string;
  joinedDate: string;
}

interface UserStats {
  storiesShared: number;
  totalListens: number;
  totalPoints: number;
  translationCount: number;
  averageRating: number;
  languagesSpoken: string[];
  achievements: Achievement[];
  recentActivity: Activity[];
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  earnedDate: string;
  icon: string;
}

interface Activity {
  id: string;
  description: string;
  timestamp: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface UserContextType {
  user: User;
  userStats: UserStats;
  updateProfile: (updates: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const mockUser: User = {
  id: '1',
  name: 'K. SUBHASH RAJ',
  culturalBackground: 'Telugu Heritage, India',
  location: 'THYDERABAD',
  joinedDate: '2024-10-15'
};

const mockUserStats: UserStats = {
  storiesShared: 12,
  totalListens: 5847,
  totalPoints: 2340,
  translationCount: 45,
  averageRating: 4.8,
  languagesSpoken: ['Hindi', 'Telugu', 'English', 'Sanskrit'],
  achievements: [
    {
      id: '1',
      title: 'Telugu Heritage Guardian',
      description: 'Shared 10+ stories preserving Telugu cultural heritage',
      earnedDate: '2024-12-01',
      icon: 'star'
    },
    {
      id: '2',
      title: 'Hyderabad Storyteller',
      description: 'Stories listened to by 1000+ people from Telangana',
      earnedDate: '2024-11-15',
      icon: 'users'
    },
    {
      id: '3',
      title: 'Indian Language Guardian',
      description: 'Contributed to AI training for Indian languages',
      earnedDate: '2024-11-01',
      icon: 'shield'
    }
  ],
  recentActivity: [
    {
      id: '1',
      description: 'Uploaded "The Legend of Charminar"',
      timestamp: '2 hours ago',
      icon: Mic
    },
    {
      id: '2',
      description: 'Earned 150 reward points',
      timestamp: '2 hours ago',
      icon: Star
    },
    {
      id: '3',
      description: 'Story translated into Hindi, Tamil & Bengali',
      timestamp: '5 hours ago',
      icon: Heart
    },
    {
      id: '4',
      description: 'Listened to "The Story of Biryani"',
      timestamp: '1 day ago',
      icon: Headphones
    }
  ]
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(mockUser);
  const [userStats] = useState<UserStats>(mockUserStats);

  const updateProfile = (updates: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <UserContext.Provider value={{
      user,
      userStats,
      updateProfile
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUserContext must be used within a UserProvider');
  }
  return context;
};