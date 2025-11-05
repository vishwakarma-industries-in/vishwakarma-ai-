import React from 'react';
import { useApp } from '../../context/AppContext';
import { MessageCircle, Trash2, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const ConversationsList: React.FC = () => {
  const { conversations, currentConversation, setCurrentConversation, deleteConversation } = useApp();

  if (conversations.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        <MessageCircle className="h-12 w-12 mx-auto mb-2 text-gray-300" />
        <p className="text-sm">No conversations yet</p>
        <p className="text-xs text-gray-400 mt-1">Start a new chat to begin</p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="p-2">
      {conversations.map((conversation) => (
        <div
          key={conversation.id}
          className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
            currentConversation?.id === conversation.id
              ? 'bg-blue-100 border border-blue-200'
              : 'hover:bg-gray-100'
          }`}
          onClick={() => setCurrentConversation(conversation)}
        >
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-gray-900 truncate">
              {conversation.title}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs text-gray-500">
                {formatDate(conversation.updatedAt)}
              </span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-500 capitalize">
                {conversation.mode}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                // More options menu would go here
              }}
              className="p-1 rounded hover:bg-gray-200 transition-colors"
            >
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteConversation(conversation.id);
              }}
              className="p-1 rounded hover:bg-red-100 text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};