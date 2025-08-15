import React from 'react';
import { Mic, BookOpen, Bot, User, Shield, Globe, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  activeView: 'feed' | 'record' | 'bot' | 'profile';
  setActiveView: (view: 'feed' | 'record' | 'bot' | 'profile') => void;
  onShowConsent: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onShowConsent }) => {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="bg-white shadow-lg border-b-4 border-sky-400 dark:bg-slate-800 dark:border-sky-700">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-slate-100">StoryKeeper</h1>
              <p className="text-sm text-gray-600 dark:text-slate-300">Preserve • Translate • Share</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setActiveView('feed')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeView === 'feed' 
                  ? 'bg-sky-600 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-sky-100 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Globe className="w-5 h-5" />
              <span>Discover</span>
            </button>
            
            <button
              onClick={() => setActiveView('record')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeView === 'record' 
                  ? 'bg-sky-600 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-sky-100 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Mic className="w-5 h-5" />
              <span>Record</span>
            </button>
            
            <button
              onClick={() => setActiveView('bot')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeView === 'bot' 
                  ? 'bg-sky-600 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-sky-100 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Bot className="w-5 h-5" />
              <span>AI Stories</span>
            </button>

            <button
              onClick={onShowConsent}
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-sky-600 transition-colors dark:text-slate-300 dark:hover:text-sky-400"
              title="Privacy & Cultural Rights"
            >
              <Shield className="w-5 h-5" />
            </button>

            <button
              onClick={toggleTheme}
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-sky-600 transition-colors dark:text-slate-300 dark:hover:text-sky-400"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </nav>

          {/* Profile Button */}
          <button
            onClick={() => setActiveView('profile')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              activeView === 'profile' 
                ? 'bg-sky-600 text-white shadow-lg' 
                : 'text-gray-700 hover:bg-sky-100 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="hidden sm:inline">Profile</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex justify-around">
          <button
            onClick={() => setActiveView('feed')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeView === 'feed' ? 'text-sky-600' : 'text-gray-600 dark:text-slate-300'
            }`}
          >
            <Globe className="w-6 h-6" />
            <span className="text-xs mt-1">Discover</span>
          </button>
          
          <button
            onClick={() => setActiveView('record')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeView === 'record' ? 'text-sky-600' : 'text-gray-600 dark:text-slate-300'
            }`}
          >
            <Mic className="w-6 h-6" />
            <span className="text-xs mt-1">Record</span>
          </button>
          
          <button
            onClick={() => setActiveView('bot')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeView === 'bot' ? 'text-sky-600' : 'text-gray-600 dark:text-slate-300'
            }`}
          >
            <Bot className="w-6 h-6" />
            <span className="text-xs mt-1">AI Stories</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;