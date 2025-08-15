import React, { useState } from 'react';
import { X, Globe, Languages, MapPin, Clock, Award, Volume2, Download } from 'lucide-react';
import { Story } from '../types/Story';

interface StoryDetailModalProps {
  story: Story;
  onClose: () => void;
}

const StoryDetailModal: React.FC<StoryDetailModalProps> = ({ story, onClose }) => {
  const [targetLanguage, setTargetLanguage] = useState<string>('English');

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">{story.title}</h2>
            <div className="mt-1 flex items-center gap-4 text-sm text-gray-600 dark:text-slate-300">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{story.region}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{Math.floor(story.duration/60)}:{(story.duration%60).toString().padStart(2,'0')}</span>
              <span className="flex items-center gap-1"><Globe className="w-4 h-4" />{story.originalLanguage}</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Storyteller and description */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center font-semibold">
                {story.storyteller.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-slate-100">{story.storyteller}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400">{story.culturalContext}</p>
              </div>
            </div>
            <p className="text-gray-700 dark:text-slate-200 leading-relaxed">{story.description}</p>
          </div>

          {/* Listen and download */}
          <div className="flex flex-wrap items-center gap-3">
            <button className="px-4 py-2 rounded-lg bg-sky-600 text-white hover:bg-sky-700 inline-flex items-center gap-2">
              <Volume2 className="w-5 h-5" /> Listen
            </button>
            <button className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-slate-200 hover:bg-gray-200 dark:hover:bg-slate-600 inline-flex items-center gap-2">
              <Download className="w-5 h-5" /> Download
            </button>
            <div className="ml-auto flex items-center gap-2 text-sky-700 dark:text-sky-400">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">+{story.rewardPoints} points</span>
            </div>
          </div>

          {/* Translation */}
          <div className="border rounded-xl border-gray-200 dark:border-slate-700 p-4">
            <div className="flex items-center gap-2 mb-3 text-gray-900 dark:text-slate-100">
              <Languages className="w-5 h-5" />
              <h3 className="font-semibold">Translate</h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-gray-600 dark:text-slate-300">Available:</span>
              <div className="flex flex-wrap gap-2">
                {story.availableLanguages.map((lang) => (
                  <span key={lang} className="px-3 py-1 text-xs rounded-full bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-slate-200">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <label className="text-sm text-gray-700 dark:text-slate-200">Translate to</label>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="p-2 border rounded-lg bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-slate-100"
              >
                {['English','Spanish','French','German','Hindi','Japanese','Arabic'].map((lang) => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
              <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Generate Translation</button>
            </div>
          </div>

          {/* Cultural Note */}
          {story.culturalNote && (
            <div className="p-4 rounded-lg bg-sky-50 dark:bg-slate-700 border border-sky-200 dark:border-slate-600 text-sky-900 dark:text-slate-100">
              <p className="text-sm"><span className="font-semibold">Cultural Note:</span> {story.culturalNote}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryDetailModal;


