import React from 'react';
import { 
  Lightbulb, 
  X, 
  Menu, 
  Upload, 
  BarChart3, 
  BookOpen, 
  TrendingUp, 
  Globe, 
  Settings, 
  Users, 
  ChevronDown,
  Zap,
  FlaskConical,
  Code,
  Stethoscope,
  Brain
} from 'lucide-react';

const NavItem = ({ icon: Icon, text, isActive, isCollapsed }) => (
  <button className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl transition-all duration-200 ${
    isActive 
      ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' 
      : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
  }`}>
    <Icon size={18} />
    {!isCollapsed && <span className="font-medium">{text}</span>}
  </button>
);

const Sidebar = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  selectedDeck, 
  setSelectedDeck 
}) => {
  const studyDecks = [
    { name: 'Physics Chapter 12', subject: 'Physics', progress: 75, icon: Zap, color: 'text-orange-500' },
    { name: 'Organic Chemistry Notes', subject: 'Chemistry', progress: 60, icon: FlaskConical, color: 'text-orange-500' },
    { name: 'Calculus Integration', subject: 'Mathematics', progress: 90, icon: Code, color: 'text-orange-500' },
    { name: 'Cell Biology Basics', subject: 'Biology', progress: 45, icon: Stethoscope, color: 'text-orange-500' },
    { name: 'World History Notes', subject: 'History', progress: 30, icon: BookOpen, color: 'text-orange-500' },
    { name: 'Psychology Fundamentals', subject: 'Psychology', progress: 85, icon: Brain, color: 'text-orange-500' }
  ];

  return (
    <div className={`${sidebarOpen ? 'w-72' : 'w-16'} bg-gray-900 text-white flex flex-col transition-all duration-300 shadow-2xl`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <Lightbulb size={20} className="text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold text-white">StudyGenie</h1>
                <p className="text-xs text-gray-400">AI-Powered Learning</p>
              </div>
            )}
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-gray-800 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Upload Section */}
      {sidebarOpen && (
        <div className="p-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg">
            <Upload size={18} />
            <span className="font-medium">Upload Material</span>
          </button>
        </div>
      )}

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        <nav className="px-4 space-y-2">
          <NavItem icon={BarChart3} text="Dashboard" isActive={false} isCollapsed={!sidebarOpen} />
          <NavItem icon={BookOpen} text="Study Hub" isActive={true} isCollapsed={!sidebarOpen} />
          <NavItem icon={TrendingUp} text="Progress" isActive={false} isCollapsed={!sidebarOpen} />
          <NavItem icon={Globe} text="Languages" isActive={false} isCollapsed={!sidebarOpen} />
        </nav>

        {sidebarOpen && (
          <div className="px-4 mt-8">
            <div className="flex items-center gap-2 mb-4">
              <ChevronDown size={16} className="text-gray-400" />
              <span className="text-sm font-semibold text-gray-300">Study Materials</span>
            </div>
            
            <div className="space-y-2">
              {studyDecks.map((deck, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDeck(deck.name)}
                  className={`w-full group transition-all duration-200 ${
                    selectedDeck === deck.name 
                      ? 'bg-orange-500/20 border border-orange-500/30' 
                      : 'hover:bg-gray-800 border border-transparent'
                  } rounded-xl p-3`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <deck.icon size={16} className={selectedDeck === deck.name ? 'text-orange-400' : 'text-gray-400'} />
                    <span className={`text-sm font-medium truncate ${selectedDeck === deck.name ? 'text-orange-300' : 'text-gray-300'}`}>
                      {deck.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{deck.subject}</span>
                    <span className={selectedDeck === deck.name ? 'text-orange-400' : 'text-gray-400'}>
                      {deck.progress}%
                    </span>
                  </div>
                  <div className="mt-2 bg-gray-700 h-1 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${
                        selectedDeck === deck.name ? 'bg-orange-500' : 'bg-gray-600'
                      }`}
                      style={{ width: `${deck.progress}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Settings */}
      <div className="p-4 border-t border-gray-700">
        <NavItem icon={Settings} text="Settings" isActive={false} isCollapsed={!sidebarOpen} />
        <NavItem icon={Users} text="Community" isActive={false} isCollapsed={!sidebarOpen} />
      </div>
    </div>
  );
};

export default Sidebar;
