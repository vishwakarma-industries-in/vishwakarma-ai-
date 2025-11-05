import { AIModel } from '../types';

export const AI_MODELS: AIModel[] = [
  {
    id: 'x-ai/grok-4-fast:free',
    displayName: 'Grok-4',
    provider: 'Vishwakarma Industries',
    description: 'Fast and intelligent responses',
    capabilities: ['chat', 'reasoning', 'analysis']
  },
  {
    id: 'deepseek/deepseek-chat-v3.1:free',
    displayName: 'Vishwakarma v1',
    provider: 'Vishwakarma Industries',
    description: 'Primary Vishwakarma AI assistant',
    capabilities: ['chat', 'reasoning', 'multilingual']
  },
  {
    id: 'openai/gpt-oss-20b:free',
    displayName: 'gpt-oss',
    provider: 'Vishwakarma Industries',
    description: 'Open source GPT model',
    capabilities: ['chat', 'creative', 'analysis']
  },
  {
    id: 'z-ai/glm-4.5-air:free',
    displayName: 'Vishwakarma v2',
    provider: 'Vishwakarma Industries',
    description: 'Advanced Vishwakarma AI model',
    capabilities: ['chat', 'reasoning', 'research']
  },
  {
    id: 'qwen/qwen3-coder:free',
    displayName: 'coder3',
    provider: 'Vishwakarma Industries',
    description: 'Specialized for coding and development',
    capabilities: ['coding', 'debugging', 'analysis']
  },
  {
    id: 'moonshotai/kimi-k2:free',
    displayName: 'kimi k2',
    provider: 'Vishwakarma Industries',
    description: 'Conversational AI assistant',
    capabilities: ['chat', 'creative', 'reasoning']
  },
  {
    id: 'deepseek/deepseek-r1-0528:free',
    displayName: 'deepseek-r1',
    provider: 'Vishwakarma Industries',
    description: 'Research and reasoning focused',
    capabilities: ['research', 'analysis', 'reasoning']
  },
  {
    id: 'qwen/qwen3-235b-a22b:free',
    displayName: 'think-3',
    provider: 'Vishwakarma Industries',
    description: 'Advanced thinking and problem solving',
    capabilities: ['reasoning', 'problem-solving', 'analysis']
  },
  {
    id: 'microsoft/mai-ds-r1:free',
    displayName: 'Vishwakarma think-4',
    provider: 'Vishwakarma Industries',
    description: 'Premium thinking model',
    capabilities: ['reasoning', 'analysis', 'research']
  },
  {
    id: 'google/gemma-3-27b-it:free',
    displayName: 'Vision-2',
    provider: 'Vishwakarma Industries',
    description: 'Vision and multimodal capabilities',
    capabilities: ['vision', 'multimodal', 'analysis']
  },
  {
    id: 'mistralai/mistral-small-3.2-24b-instruct:free',
    displayName: 'vision-1',
    provider: 'Vishwakarma Industries',
    description: 'Vision processing model',
    capabilities: ['vision', 'image-analysis', 'chat']
  },
  {
    id: 'qwen/qwen2.5-vl-72b-instruct:free',
    displayName: 'smart-1',
    provider: 'Vishwakarma Industries',
    description: 'Smart general-purpose assistant',
    capabilities: ['chat', 'reasoning', 'multilingual']
  }
];

export const API_CONFIG = {
  OPENROUTER_API_KEY: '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',
  LANGSEARCH_API_KEY: 'sk-53ead8763002404c9bfe3daf3dddf934',
  OPENROUTER_BASE_URL: 'https://openrouter.ai/api/v1/chat/completions',
  LANGSEARCH_BASE_URL: 'https://api.langsearch.com/v1/search'
};