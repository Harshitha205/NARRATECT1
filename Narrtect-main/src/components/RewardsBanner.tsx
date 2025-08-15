import React from 'react';
import { Trophy, Star, Zap, Users } from 'lucide-react';

const RewardsBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-sky-400 via-indigo-500 to-indigo-600 dark:from-slate-700 dark:via-slate-700 dark:to-slate-700 rounded-xl p-6 text-white shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Earn Rewards for Every Story!</h2>
          <p className="text-indigo-100 dark:text-slate-200 mb-4">
            Share your cultural heritage and earn points for translations, listens, and community engagement.
          </p>
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5" />
              <span>Upload: 50-150 pts</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Per Listen: 10 pts</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Translations: 25 pts</span>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Trophy className="w-16 h-16 mx-auto mb-2 text-indigo-200 dark:text-slate-300" />
          <p className="font-bold text-lg">Top Contributor</p>
          <p className="text-indigo-100 dark:text-slate-200 text-sm">This Month</p>
        </div>
      </div>
    </div>
  );
};

export default RewardsBanner;