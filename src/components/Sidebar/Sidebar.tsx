import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ConversationsList } from './ConversationsList';
import { WeatherWidget } from '../Widgets/WeatherWidget';
import { 
  MessageCircle, 
  History, 
  Bookmark, 
  Settings, 
  Plus,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'conversations' | 'history' | 'bookmarks'>('conversations');
  const { setCurrentConversation } = useApp();

  const handleNewChat = () => {
    setCurrentConversation(null);
  };

  if (isCollapsed) {
    return (
      <div className="w-16 bg-gray-50 border-r border-gray-200 flex flex-col">
        <div className="p-4">
          <button
            onClick={() => setIsCollapsed(false)}
            className="w-full p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </button>
        </div>
        
        <div className="flex-1 flex flex-col items-center space-y-4 p-2">
          <button
            onClick={handleNewChat}
            className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
          </button>
          
          <button className="p-3 rounded-lg hover:bg-gray-100 transition-colors">
            <MessageCircle className="h-5 w-5 text-gray-600" />
          </button>
          
          <button className="p-3 rounded-lg hover:bg-gray-100 transition-colors">
            <History className="h-5 w-5 text-gray-600" />
          </button>
          
          <button className="p-3 rounded-lg hover:bg-gray-100 transition-colors">
            <Bookmark className="h-5 w-5 text-gray-600" />
          </button>
        </div>
        
        <div className="p-2">
          <button className="p-3 rounded-lg hover:bg-gray-100 transition-colors">
            <Settings className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Vishwakarma AI</h2>
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="h-4 w-4 text-gray-600" />
          </button>
        </div>
        
        <button
          onClick={handleNewChat}
          className="w-full flex items-center justify-center space-x-2 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>New Chat</span>
        </button>
      </div>

      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('conversations')}
          className={`flex-1 flex items-center justify-center space-x-2 p-3 text-sm font-medium transition-colors ${
            activeTab === 'conversations'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
          }`}
        >
          <MessageCircle className="h-4 w-4" />
          <span>Chats</span>
        </button>
        
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 flex items-center justify-center space-x-2 p-3 text-sm font-medium transition-colors ${
            activeTab === 'history'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
          }`}
        >
          <History className="h-4 w-4" />
          <span>History</span>
        </button>
        
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex-1 flex items-center justify-center space-x-2 p-3 text-sm font-medium transition-colors ${
            activeTab === 'bookmarks'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>Saved</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === 'conversations' && <ConversationsList />}
        {activeTab === 'history' && (
          <div className="p-4 text-center text-gray-500">
            <History className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>Chat history will appear here</p>
          </div>
        )}
        {activeTab === 'bookmarks' && (
          <div className="p-4 text-center text-gray-500">
            <Bookmark className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>Bookmarked messages will appear here</p>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <WeatherWidget />
      </div>
    </div>
  );
};