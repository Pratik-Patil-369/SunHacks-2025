import React, { useState } from 'react';
import { 
  Lightbulb, 
  X, 
  Menu, 
  Settings, 
  Users, 
  ChevronDown,
  Plus,
  MessageSquare,
  Clock,
  User,
  LogOut,
  HelpCircle,
  Trash2,
  Edit3,
  Search
} from 'lucide-react';

const NavItem = ({ icon: Icon, text, isActive, isCollapsed, onClick, badge }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all duration-200 ${
      isActive 
        ? 'bg-gray-700 text-white' 
        : 'text-gray-300 hover:text-white hover:bg-gray-700'
    }`}
  >
    <Icon size={18} />
    {!isCollapsed && (
      <div className="flex items-center justify-between flex-1">
        <span className="font-medium">{text}</span>
        {badge && (
          <span className="bg-gray-600 text-gray-300 text-xs px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>
    )}
  </button>
);

const ChatHistoryItem = ({ title, date, isActive, isCollapsed, onClick, onDelete, onEdit }) => (
  <div className={`group relative ${isCollapsed ? 'px-2' : 'px-3'}`}>
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-2 py-2 text-sm rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-gray-700 text-white' 
          : 'text-gray-300 hover:text-white hover:bg-gray-700'
      }`}
    >
      <MessageSquare size={16} />
      {!isCollapsed && (
        <div className="flex items-center justify-between flex-1 min-w-0">
          <div className="flex-1 min-w-0">
            <div className="truncate font-medium">{title}</div>
            <div className="text-xs text-gray-500 truncate">{date}</div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="p-1 hover:bg-gray-600 rounded"
            >
              <Edit3 size={12} />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-1 hover:bg-gray-600 rounded text-red-400"
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>
      )}
    </button>
  </div>
);

const Sidebar = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  selectedDeck, 
  setSelectedDeck 
}) => {
  const [activeSection, setActiveSection] = useState('new-chat');
  const [searchQuery, setSearchQuery] = useState('');
  const [profileExpanded, setProfileExpanded] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: 'Physics Chapter 12 Discussion', date: '2 hours ago', active: false },
    { id: 2, title: 'Chemistry Lab Questions', date: 'Yesterday', active: false },
    { id: 3, title: 'Math Problem Solving', date: '3 days ago', active: false },
    { id: 4, title: 'Biology Study Session', date: '1 week ago', active: false },
  ]);

  const handleNewChat = () => {
    setActiveSection('new-chat');
    // Reset any active chat history
    setChatHistory(prev => prev.map(chat => ({ ...chat, active: false })));
  };

  const handleChatSelect = (chatId) => {
    setActiveSection('chat');
    setChatHistory(prev => prev.map(chat => ({ 
      ...chat, 
      active: chat.id === chatId 
    })));
  };

  const handleDeleteChat = (chatId) => {
    setChatHistory(prev => prev.filter(chat => chat.id !== chatId));
  };

  const handleEditChat = (chatId) => {
    // Handle edit functionality
    console.log('Edit chat:', chatId);
  };

  const handleClearAllChats = () => {
    setChatHistory([]);
  };

  const toggleProfile = () => {
    setProfileExpanded(!profileExpanded);
  };

  return (
    <div className={`${sidebarOpen ? 'w-80' : 'w-16'} bg-gray-900 text-white flex flex-col transition-all duration-300 shadow-2xl`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
              <Lightbulb size={16} className="text-white" />
            </div>
                         {sidebarOpen && (
               <div>
                 <h1 className="text-xl font-black text-white tracking-wide" style={{ 
                   fontFamily: 'system-ui, -apple-system, sans-serif',
                   textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                   background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                   WebkitBackgroundClip: 'text',
                   WebkitTextFillColor: 'transparent',
                   backgroundClip: 'text'
                 }}>
                   गुरुजीNi
                 </h1>
                 <p className="text-xs text-gray-400">AI Learning Assistant</p>
               </div>
             )}
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-gray-800 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4 border-b border-gray-700">
        <button 
          onClick={handleNewChat}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all duration-200 ${
            activeSection === 'new-chat'
              ? 'bg-gray-700 text-white border border-gray-600'
              : 'text-gray-300 hover:text-white hover:bg-gray-700 border border-gray-700'
          }`}
        >
          <Plus size={18} />
          {sidebarOpen && <span className="font-medium">New Chat</span>}
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto">
        {sidebarOpen && (
          <div className="p-4">
            {/* Search Bar */}
            <div className="relative mb-4">
              <Search size={14} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search chats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-gray-600"
              />
            </div>
            
            <div className="flex items-center gap-2 mb-3">
              <Clock size={14} className="text-gray-400" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Recent Chats</span>
            </div>
            
            <div className="space-y-1">
              {chatHistory
                .filter(chat => 
                  chat.title.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((chat) => (
                <ChatHistoryItem
                  key={chat.id}
                  title={chat.title}
                  date={chat.date}
                  isActive={chat.active}
                  isCollapsed={!sidebarOpen}
                  onClick={() => handleChatSelect(chat.id)}
                  onDelete={() => handleDeleteChat(chat.id)}
                  onEdit={() => handleEditChat(chat.id)}
                />
              ))}
            </div>
            
            {chatHistory.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-700">
                <button
                  onClick={handleClearAllChats}
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded transition-colors"
                >
                  <Trash2 size={12} />
                  <span>Clear all chats</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

             {/* Bottom Section - Profile & Settings */}
       <div className="border-t border-gray-700">
         {/* Profile Section */}
         <div className="p-4">
           <div 
             onClick={toggleProfile}
             className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer group"
           >
             <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
               <User size={16} className="text-white" />
             </div>
             {sidebarOpen && (
               <div className="flex-1 min-w-0">
                 <div className="text-sm font-medium text-white truncate">John Doe</div>
                 <div className="text-xs text-gray-400 truncate">john.doe@email.com</div>
               </div>
             )}
             {sidebarOpen && (
               <div className={`transition-transform duration-200 ${profileExpanded ? 'rotate-180' : ''}`}>
                 <ChevronDown size={14} className="text-gray-400" />
               </div>
             )}
           </div>
         </div>

         {/* Collapsible Settings & Help */}
         {sidebarOpen && profileExpanded && (
           <div className="px-4 pb-4 space-y-1 border-t border-gray-700 pt-2">
             <NavItem icon={Settings} text="Settings" isActive={false} isCollapsed={false} />
             <NavItem icon={HelpCircle} text="Help & FAQ" isActive={false} isCollapsed={false} />
             <NavItem icon={LogOut} text="Sign Out" isActive={false} isCollapsed={false} />
           </div>
         )}
       </div>
    </div>
  );
};

export default Sidebar;
