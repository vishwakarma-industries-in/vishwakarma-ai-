import React, { createContext, useContext, useState, useEffect } from 'react';
import { Conversation, OperatingMode, WeatherData } from '../types';
import { AI_MODELS } from '../config/models';

interface AppContextType {
  currentConversation: Conversation | null;
  conversations: Conversation[];
  selectedModel: string;
  currentMode: OperatingMode;
  weather: WeatherData | null;
  isTyping: boolean;
  setCurrentConversation: (conversation: Conversation | null) => void;
  setConversations: (conversations: Conversation[]) => void;
  setSelectedModel: (model: string) => void;
  setCurrentMode: (mode: OperatingMode) => void;
  setIsTyping: (isTyping: boolean) => void;
  addConversation: (conversation: Conversation) => void;
  updateConversation: (conversation: Conversation) => void;
  deleteConversation: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedModel, setSelectedModel] = useState(AI_MODELS[1].id); // Default to Vishwakarma v1
  const [currentMode, setCurrentMode] = useState<OperatingMode>('teaching');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Load conversations from localStorage
    const savedConversations = localStorage.getItem('vishwakarma_conversations');
    if (savedConversations) {
      setConversations(JSON.parse(savedConversations));
    }

    // Mock weather data
    setWeather({
      location: 'Mumbai, India',
      temperature: 28,
      condition: 'Partly Cloudy',
      icon: '🌤️',
      humidity: 65,
      windSpeed: 12
    });
  }, []);

  const addConversation = (conversation: Conversation) => {
    const updatedConversations = [conversation, ...conversations];
    setConversations(updatedConversations);
    localStorage.setItem('vishwakarma_conversations', JSON.stringify(updatedConversations));
  };

  const updateConversation = (conversation: Conversation) => {
    const updatedConversations = conversations.map(conv => 
      conv.id === conversation.id ? conversation : conv
    );
    setConversations(updatedConversations);
    localStorage.setItem('vishwakarma_conversations', JSON.stringify(updatedConversations));
  };

  const deleteConversation = (id: string) => {
    const updatedConversations = conversations.filter(conv => conv.id !== id);
    setConversations(updatedConversations);
    localStorage.setItem('vishwakarma_conversations', JSON.stringify(updatedConversations));
    if (currentConversation?.id === id) {
      setCurrentConversation(null);
    }
  };

  return (
    <AppContext.Provider value={{
      currentConversation,
      conversations,
      selectedModel,
      currentMode,
      weather,
      isTyping,
      setCurrentConversation,
      setConversations,
      setSelectedModel,
      setCurrentMode,
      setIsTyping,
      addConversation,
      updateConversation,
      deleteConversation
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};