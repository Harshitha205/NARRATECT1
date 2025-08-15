import React, { useState } from 'react';
import { Shield, Users, Globe, Award, CheckCircle, X, FileText, Heart } from 'lucide-react';

interface ConsentModalProps {
  onClose: () => void;
}

const ConsentModal: React.FC<ConsentModalProps> = ({ onClose }) => {
  type SectionId = 'overview' | 'rights' | 'data' | 'community';
  const [activeSection, setActiveSection] = useState<SectionId>('overview');

  const sections = [
    { id: 'overview' as SectionId, label: 'Overview', icon: Shield },
    { id: 'rights' as SectionId, label: 'Cultural Rights', icon: Heart },
    { id: 'data' as SectionId, label: 'Data Usage', icon: Globe },
    { id: 'community' as SectionId, label: 'Community Guidelines', icon: Users }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8" />
              <div>
                <h2 className="text-2xl font-bold">Cultural Heritage Protection</h2>
                <p className="text-blue-100">Your rights, our commitment to preserving cultural stories</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex h-[600px]">
          {/* Navigation */}
          <div className="w-64 bg-gray-50 p-6 border-r">
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors text-left ${
                      activeSection === section.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{section.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeSection === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Commitment to Cultural Heritage</h3>
                  <p className="text-gray-600 leading-relaxed">
                    StoryKeeper is dedicated to preserving and sharing cultural stories while respecting the rights 
                    and traditions of storytellers and their communities. We believe that cultural heritage belongs 
                    to its people, and technology should serve to amplify, not appropriate, these precious narratives.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <CheckCircle className="w-8 h-8 text-green-600 mb-3" />
                    <h4 className="font-semibold text-green-900 mb-2">You Own Your Stories</h4>
                    <p className="text-green-800 text-sm">
                      You retain full ownership and copyright of your stories. We never claim ownership 
                      of your cultural content.
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <Globe className="w-8 h-8 text-blue-600 mb-3" />
                    <h4 className="font-semibold text-blue-900 mb-2">Respectful Translation</h4>
                    <p className="text-blue-800 text-sm">
                      Our AI is trained to preserve cultural nuance and context, never losing the 
                      essence of your original story.
                    </p>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <Users className="w-8 h-8 text-purple-600 mb-3" />
                    <h4 className="font-semibold text-purple-900 mb-2">Community Control</h4>
                    <p className="text-purple-800 text-sm">
                      Communities can designate cultural guardians who review sensitive content 
                      before publication.
                    </p>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <Award className="w-8 h-8 text-orange-600 mb-3" />
                    <h4 className="font-semibold text-orange-900 mb-2">Fair Compensation</h4>
                    <p className="text-orange-800 text-sm">
                      Earn points and rewards for sharing your stories, with plans for direct 
                      monetary compensation in the future.
                    </p>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h4 className="font-semibold text-yellow-900 mb-3">Important Note</h4>
                  <p className="text-yellow-800 text-sm leading-relaxed">
                    This platform is designed to celebrate and preserve cultural diversity. If you have concerns 
                    about how your stories or cultural content are being used, please contact our Cultural 
                    Liaison team immediately. We are committed to addressing any issues promptly and respectfully.
                  </p>
                </div>
              </div>
            )}

            {activeSection === 'rights' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Your Cultural Rights</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    As a storyteller, you have specific rights that we actively protect and promote.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">1. Right to Attribution</h4>
                    <p className="text-gray-600 text-sm">
                      Your name and cultural background will always be credited with your stories. 
                      You can choose the level of detail you're comfortable sharing.
                    </p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">2. Right to Cultural Context</h4>
                    <p className="text-gray-600 text-sm">
                      You can provide cultural notes and context that will be preserved and shared 
                      alongside your story to ensure proper understanding.
                    </p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">3. Right to Withdraw</h4>
                    <p className="text-gray-600 text-sm">
                      You can request removal of your stories at any time. We will honor these 
                      requests within 30 days and remove content from AI training datasets.
                    </p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">4. Right to Community Review</h4>
                    <p className="text-gray-600 text-sm">
                      Stories containing sacred or sensitive cultural elements can be reviewed by 
                      designated community elders or cultural guardians before publication.
                    </p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">5. Right to Compensation</h4>
                    <p className="text-gray-600 text-sm">
                      You earn rewards for every story shared, listen generated, and translation created. 
                      These points can be redeemed for platform benefits or future monetary compensation.
                    </p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">6. Right to Cultural Sensitivity</h4>
                    <p className="text-gray-600 text-sm">
                      Our AI translation systems are specifically trained to recognize and preserve 
                      cultural nuance, sacred elements, and traditional meanings.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'data' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Data Usage & AI Training</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Understand how your stories may be used to improve AI systems for language preservation.
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-semibold text-blue-900 mb-3">Optional AI Dataset Contribution</h4>
                  <p className="text-blue-800 text-sm leading-relaxed">
                    You can choose to contribute your stories to AI training datasets that help preserve 
                    and improve language models for underrepresented languages. This is entirely optional 
                    and you maintain full control over this decision.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">What happens if you opt in:</h4>
                    <ul className="text-gray-600 text-sm space-y-2 ml-4">
                      <li>• Your stories help train AI to better understand your language</li>
                      <li>• Cultural context and nuance are preserved in training data</li>
                      <li>• Attribution to your community is maintained</li>
                      <li>• You earn additional reward points for contribution</li>
                      <li>• You can withdraw consent at any time</li>
                    </ul>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">What happens if you opt out:</h4>
                    <ul className="text-gray-600 text-sm space-y-2 ml-4">
                      <li>• Your stories are used only for platform functionality</li>
                      <li>• Translation and transcription services still work normally</li>
                      <li>• No impact on your ability to share and earn rewards</li>
                      <li>• Your content is never used for AI training</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h4 className="font-semibold text-green-900 mb-3">Data Security</h4>
                  <p className="text-green-800 text-sm leading-relaxed">
                    All data is encrypted, stored securely, and never shared with third parties without 
                    explicit consent. We follow international best practices for cultural heritage 
                    data protection.
                  </p>
                </div>
              </div>
            )}

            {activeSection === 'community' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Community Guidelines</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Together, we build a respectful community that celebrates cultural diversity.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900 mb-2">✓ Encouraged Content</h4>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>• Traditional folktales and legends</li>
                      <li>• Personal cultural experiences</li>
                      <li>• Historical narratives from your community</li>
                      <li>• Educational stories about traditions</li>
                      <li>• Stories that celebrate cultural values</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-900 mb-2">⚠ Sensitive Content</h4>
                    <ul className="text-yellow-800 text-sm space-y-1">
                      <li>• Sacred or ceremonial stories (community review recommended)</li>
                      <li>• Stories containing traditional ecological knowledge</li>
                      <li>• Content with spiritual or religious significance</li>
                      <li>• Stories that may have trademark or cultural protections</li>
                    </ul>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-red-900 mb-2">✗ Prohibited Content</h4>
                    <ul className="text-red-800 text-sm space-y-1">
                      <li>• Stories that promote hatred or discrimination</li>
                      <li>• Content that misrepresents other cultures</li>
                      <li>• Copyrighted material without permission</li>
                      <li>• Stories containing harmful stereotypes</li>
                      <li>• Content that violates cultural taboos</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Community Moderation</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    Our moderation team includes cultural liaisons from diverse backgrounds who understand 
                    the nuances of different storytelling traditions. They work with AI tools to:
                  </p>
                  <ul className="text-gray-600 text-sm space-y-1 ml-4">
                    <li>• Review flagged content for cultural sensitivity</li>
                    <li>• Coordinate with community elders when needed</li>
                    <li>• Ensure accurate cultural context in translations</li>
                    <li>• Protect sacred or sensitive cultural information</li>
                  </ul>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <h4 className="font-semibold text-purple-900 mb-3">Reporting & Support</h4>
                  <p className="text-purple-800 text-sm leading-relaxed">
                    If you encounter content that concerns you or violates these guidelines, please use our 
                    reporting system. Our cultural liaison team investigates all reports within 24 hours and 
                    works with relevant communities to resolve issues respectfully.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t bg-gray-50 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <FileText className="w-4 h-4" />
            <span>Last updated: December 2024</span>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Close
            </button>
            <a
              href="mailto:cultural@storykeeper.com"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Contact Cultural Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsentModal;