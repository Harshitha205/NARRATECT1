import React, { useState } from 'react';
import Header from './components/Header';
import StoryFeed from './components/StoryFeed';
import RecordingModal from './components/RecordingModal';
import StorytellerBot from './components/StorytellerBot';
import ProfilePanel from './components/ProfilePanel';
import ConsentModal from './components/ConsentModal';
import { StoryProvider } from './contexts/StoryContext';
import { UserProvider } from './contexts/UserContext';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  const [activeView, setActiveView] = useState<'feed' | 'record' | 'bot' | 'profile'>('feed');
  const [showConsent, setShowConsent] = useState(false);

  return (
    <ThemeProvider>
      <UserProvider>
        <StoryProvider>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-indigo-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
          <Header 
            activeView={activeView} 
            setActiveView={setActiveView}
            onShowConsent={() => setShowConsent(true)}
          />
          
          <main className="container mx-auto px-4 py-6 max-w-6xl">
            {activeView === 'feed' && <StoryFeed />}
            {activeView === 'record' && <RecordingModal onClose={() => setActiveView('feed')} />}
            {activeView === 'bot' && <StorytellerBot />}
            {activeView === 'profile' && <ProfilePanel />}
          </main>

          {showConsent && (
            <ConsentModal onClose={() => setShowConsent(false)} />
          )}
        </div>
        </StoryProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;