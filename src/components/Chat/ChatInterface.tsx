import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../hooks/useTranslation';
import { ChatMessage, MessagesList } from './index';
import { QuickActions } from './QuickActions';
import { ChatInput } from './ChatInput';
import { ModeSelector } from './ModeSelector';
import { Conversation, ChatMessage as ChatMessageType, OperatingMode } from '../../types';
import { openRouterAPI } from '../../services/api';
import { v4 as uuidv4 } from 'uuid';

export const ChatInterface: React.FC = () => {
  const { user } = useAuth();
  const { 
    currentConversation, 
    selectedModel, 
    currentMode,
    isTyping,
    setIsTyping,
    setCurrentConversation,
    addConversation,
    updateConversation
  } = useApp();
  const { getGreeting, t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentConversation) {
      setMessages(currentConversation.messages);
    } else {
      setMessages([]);
    }
  }, [currentConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessageType = {
      id: uuidv4(),
      content: content.trim(),
      role: 'user',
      timestamp: new Date().toISOString(),
      model: selectedModel,
      mode: currentMode
    };

    let updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsTyping(true);

    try {
      // Create or update conversation
      let conversation = currentConversation;
      if (!conversation) {
        conversation = {
          id: uuidv4(),
          title: content.slice(0, 50) + (content.length > 50 ? '...' : ''),
          messages: updatedMessages,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          model: selectedModel,
          mode: currentMode
        };
        addConversation(conversation);
        setCurrentConversation(conversation);
      }

      // Get AI response
      const aiResponse = await openRouterAPI.sendMessage(updatedMessages, selectedModel, currentMode);
      
      const aiMessage: ChatMessageType = {
        id: uuidv4(),
        content: aiResponse,
        role: 'assistant',
        timestamp: new Date().toISOString(),
        model: selectedModel,
        mode: currentMode
      };

      updatedMessages = [...updatedMessages, aiMessage];
      setMessages(updatedMessages);

      // Update conversation
      const updatedConversation: Conversation = {
        ...conversation,
        messages: updatedMessages,
        updatedAt: new Date().toISOString()
      };
      
      updateConversation(updatedConversation);
      setCurrentConversation(updatedConversation);

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: ChatMessageType = {
        id: uuidv4(),
        content: 'Sorry, I encountered an error. Please try again.',
        role: 'assistant',
        timestamp: new Date().toISOString(),
        model: selectedModel,
        mode: currentMode
      };
      
      updatedMessages = [...updatedMessages, errorMessage];
      setMessages(updatedMessages);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = (action: string) => {
    const actionPrompts: { [key: string]: string } = {
      'write_first_draft': 'Help me write a first draft of',
      'get_advice': 'I need advice about',
      'learn_something_new': 'Teach me about',
      'create_image': 'Describe an image concept for',
      'make_plan': 'Help me create a plan for',
      'brainstorm_ideas': 'Let\'s brainstorm ideas about',
      'practice_language': 'Help me practice',
      'take_quiz': 'Create a quiz about'
    };

    const prompt = actionPrompts[action] || action;
    handleSendMessage(prompt);
  };

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-2xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {getGreeting()}, {user?.username}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {t('what_can_i_help')}
            </p>

            <QuickActions onActionClick={handleQuickAction} />
            <ModeSelector />
          </div>
        </div>

        <div className="border-t border-gray-200 p-4">
          <ChatInput onSendMessage={handleSendMessage} placeholder={t('ask_anything')} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <MessagesList messages={messages} isTyping={isTyping} />
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-200 p-4">
        <ChatInput onSendMessage={handleSendMessage} placeholder={t('ask_anything')} />
      </div>
    </div>
  );
};