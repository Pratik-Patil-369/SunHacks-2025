import React from 'react';
import { Download, Share } from 'lucide-react';

const TopBar = ({ 
  selectedDeck, 
  activeTab, 
  setActiveTab, 
  handleQuizTabClick 
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{selectedDeck}</h2>
            <p className="text-sm text-gray-500">Physics • Chapter 12: Thermodynamics</p>
          </div>
          
          <div className="flex bg-gray-100 rounded-xl p-1">
            {['Study', 'Notes', 'Quiz', 'Progress', 'Chat'].map((tab) => (
              <button
                key={tab}
                onClick={() => tab === 'Quiz' ? handleQuizTabClick() : setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <Download size={16} />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <Share size={16} />
            Share
          </button>
          <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors">
            Start Study Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
