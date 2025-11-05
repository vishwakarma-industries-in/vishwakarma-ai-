export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'en' | 'hi' | 'hinglish';
  defaultMode: OperatingMode;
  defaultModel: string;
  timeFormat: '12h' | '24h';
}

export type OperatingMode = 'teaching' | 'search' | 'research' | 'voice' | 'creative' | 'coding' | 'problem-solving';

export interface AIModel {
  id: string;
  displayName: string;
  provider: string;
  description: string;
  capabilities: string[];
}

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
  model?: string;
  mode?: OperatingMode;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
  model: string;
  mode: OperatingMode;
}

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}