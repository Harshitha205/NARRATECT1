import React, { useState } from 'react';
import { User, Award, Star, Headphones, Mic, Globe, TrendingUp, Gift, Settings, Shield } from 'lucide-react';
import { useUserContext } from '../contexts/UserContext';

const ProfilePanel: React.FC = () => {
  const { user, userStats } = useUserContext();
  type TabId = 'overview' | 'stories' | 'rewards' | 'settings';
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  const tabs = [
    { id: 'overview' as TabId, label: 'Overview', icon: User },
    { id: 'stories' as TabId, label: 'My Stories', icon: Mic },
    { id: 'rewards' as TabId, label: 'Rewards', icon: Award },
    { id: 'settings' as TabId, label: 'Settings', icon: Settings }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 text-white">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-3xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-orange-100 mb-2">{user.culturalBackground}</p>
              <p className="text-orange-100 mb-2 flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                📍 {user.location}
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <span className="flex items-center">
                  <Mic className="w-4 h-4 mr-1" />
                  {userStats.storiesShared} Stories
                </span>
                <span className="flex items-center">
                  <Star className="w-4 h-4 mr-1" />
                  {userStats.totalPoints} Points
                </span>
                <span className="flex items-center">
                  <Globe className="w-4 h-4 mr-1" />
                  {userStats.languagesSpoken.length} Languages
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b">
          <nav className="flex space-x-8 px-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-600 hover:text-orange-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4 text-center shadow-md">
                <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{userStats.totalListens.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Listens</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 text-center shadow-md">
                <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{userStats.totalPoints.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Reward Points</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 text-center shadow-md">
                <Globe className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{userStats.translationCount}</p>
                <p className="text-sm text-gray-600">Translations</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 text-center shadow-md">
                <Star className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{userStats.averageRating}</p>
                <p className="text-sm text-gray-600">Avg Rating</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {userStats.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 py-2">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <activity.icon className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">{activity.description}</p>
                      <p className="text-xs text-gray-500">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Languages */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Languages</h3>
              <div className="space-y-2">
                {userStats.languagesSpoken.map((lang, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{lang}</span>
                    <span className="text-xs text-orange-600 font-medium">Native</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Recent Achievements</h3>
              <div className="space-y-3">
                {userStats.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{achievement.title}</p>
                      <p className="text-xs text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Impact */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6 border border-green-200">
              <h3 className="font-semibold text-gray-800 mb-4">Community Impact</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Stories Preserved</span>
                  <span className="font-semibold text-green-600">{userStats.storiesShared}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Languages Helped</span>
                  <span className="font-semibold text-blue-600">{userStats.languagesSpoken.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">People Reached</span>
                  <span className="font-semibold text-purple-600">{userStats.totalListens}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stories' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">My Stories</h2>
            <div className="flex space-x-4 text-sm text-gray-600">
              <span>{userStats.storiesShared} Published</span>
              <span>2 Drafts</span>
              <span>1 Processing</span>
            </div>
          </div>
          
          <div className="text-center py-12 text-gray-500">
            <Mic className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p>Your recorded stories will appear here</p>
            <p className="text-sm">Start by recording your first story!</p>
          </div>
        </div>
      )}

      {activeTab === 'rewards' && (
        <div className="space-y-6">
          {/* Points Summary */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Reward Points</h2>
                <p className="text-yellow-100">Earn points for sharing and engaging with stories</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">{userStats.totalPoints.toLocaleString()}</p>
                <p className="text-yellow-100">Available Points</p>
              </div>
            </div>
          </div>

          {/* Rewards Store */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Rewards Store</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <Gift className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                <h4 className="font-medium text-gray-800 mb-2">Premium Features</h4>
                <p className="text-2xl font-bold text-purple-600 mb-2">1,000 pts</p>
                <p className="text-sm text-gray-600">Advanced AI translations & priority processing</p>
                <button className="mt-3 w-full py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                  Redeem
                </button>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <Star className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
                <h4 className="font-medium text-gray-800 mb-2">Cultural Consultation</h4>
                <p className="text-2xl font-bold text-yellow-600 mb-2">2,500 pts</p>
                <p className="text-sm text-gray-600">Expert review of cultural accuracy</p>
                <button className="mt-3 w-full py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors">
                  Redeem
                </button>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <Globe className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <h4 className="font-medium text-gray-800 mb-2">Language Pack</h4>
                <p className="text-2xl font-bold text-green-600 mb-2">5,000 pts</p>
                <p className="text-sm text-gray-600">Unlock additional language models</p>
                <button className="mt-3 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  Redeem
                </button>
              </div>
            </div>
          </div>

          {/* Earning History */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Earnings</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Mic className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Story Upload</p>
                    <p className="text-xs text-gray-600">2 hours ago</p>
                  </div>
                </div>
                <span className="font-semibold text-green-600">+150 pts</span>
              </div>
              
              <div className="flex items-center justify-between py-2 border-b">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Headphones className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Story Listened</p>
                    <p className="text-xs text-gray-600">5 hours ago</p>
                  </div>
                </div>
                <span className="font-semibold text-blue-600">+50 pts</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Account Settings</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={user.name}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cultural Background</label>
                  <input
                    type="text"
                    value={user.culturalBackground}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={user.location}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Joined Date</label>
                  <input
                    type="text"
                    value={user.joinedDate}
                    disabled
                    className="w-full p-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Languages</label>
                <div className="flex flex-wrap gap-2">
                  {userStats.languagesSpoken.map((lang, index) => (
                    <span key={index} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                      {lang}
                    </span>
                  ))}
                  <button className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors">
                    + Add Language
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <Shield className="w-6 h-6 mr-2 text-blue-500" />
              Privacy & Cultural Rights
            </h3>
            
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" defaultChecked className="mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Allow Story Translation</p>
                    <p className="text-sm text-gray-600">Permit translation of my stories into other languages</p>
                  </div>
                </label>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Include in AI Dataset</p>
                    <p className="text-sm text-gray-600">Contribute to AI training for language preservation</p>
                  </div>
                </label>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" defaultChecked className="mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">Cultural Heritage Protection</p>
                    <p className="text-sm text-gray-600">Require community approval for sensitive cultural content</p>
                  </div>
                </label>
              </div>
            </div>

            <button className="mt-6 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
              Save Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePanel;