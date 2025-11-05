import React from 'react';
import { ChatMessage as ChatMessageType } from '../../types';
import { AI_MODELS } from '../../config/models';
import { Copy, User, Bot } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessageType;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const model = AI_MODELS.find(m => m.id === message.model);
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex gap-4 p-6 ${isUser ? 'bg-gray-50' : 'bg-white'}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-blue-600' : 'bg-gray-600'
      }`}>
        {isUser ? (
          <User className="h-4 w-4 text-white" />
        ) : (
          <Bot className="h-4 w-4 text-white" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-medium text-gray-900">
            {isUser ? 'You' : (model?.displayName || 'AI')}
          </span>
          <span className="text-xs text-gray-500">
            {formatTime(message.timestamp)}
          </span>
          {!isUser && (
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
              {model?.provider || 'Vishwakarma Industries'}
            </span>
          )}
        </div>
        
        <div className="prose max-w-none text-gray-800">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        
        {!isUser && (
          <div className="flex items-center gap-2 mt-3">
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1 px-3 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
            >
              <Copy className="h-3 w-3" />
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
};