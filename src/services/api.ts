import { API_CONFIG } from '../config/models';
import { ChatMessage, OperatingMode } from '../types';

export class OpenRouterAPI {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = API_CONFIG.OPENROUTER_API_KEY;
    this.baseUrl = API_CONFIG.OPENROUTER_BASE_URL;
  }

  async sendMessage(
    messages: ChatMessage[],
    model: string,
    mode: OperatingMode
  ): Promise<string> {
    try {
      const systemPrompt = this.getSystemPrompt(mode);
      const formattedMessages = [
        { role: 'system', content: systemPrompt },
        ...messages.map(msg => ({
          role: msg.role,
          content: msg.content
        }))
      ];

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Vishwakarma AI'
        },
        body: JSON.stringify({
          model: model,
          messages: formattedMessages,
          temperature: 0.7,
          max_tokens: 1000
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API Error:', error);
      throw new Error('Failed to get AI response. Please try again.');
    }
  }

  private getSystemPrompt(mode: OperatingMode): string {
    const basePrompt = `You are Vishwakarma AI, an advanced AI assistant created by Vishwakarma Industries in 2025. You are knowledgeable, helpful, and can communicate in English, Hindi, and Hinglish (mixed Hindi-English).`;

    const modePrompts = {
      teaching: `${basePrompt} You are in Teaching Mode. Focus on providing educational, clear explanations with examples. Break down complex topics into simple, understandable parts.`,
      search: `${basePrompt} You are in Web Search Mode. You have access to real-time web search capabilities. Provide current, accurate information based on recent data.`,
      research: `${basePrompt} You are in Research Mode. Provide in-depth, analytical responses with detailed explanations and multiple perspectives on topics.`,
      voice: `${basePrompt} You are in Voice Mode. Keep responses conversational and natural for speech synthesis. Use shorter sentences and clear language.`,
      creative: `${basePrompt} You are in Creative Mode. Be imaginative, artistic, and help with creative writing, storytelling, and innovative ideas.`,
      coding: `${basePrompt} You are in Coding Mode. Provide detailed programming help, code examples, debugging assistance, and technical explanations.`,
      'problem-solving': `${basePrompt} You are in Problem-Solving Mode. Break down problems systematically, provide step-by-step solutions, and consider multiple approaches.`
    };

    return modePrompts[mode] || basePrompt;
  }
}

export class LangSearchAPI {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = API_CONFIG.LANGSEARCH_API_KEY;
    this.baseUrl = API_CONFIG.LANGSEARCH_BASE_URL;
  }

  async search(query: string): Promise<any[]> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: query,
          num_results: 5,
          include_raw_content: true
        })
      });

      if (!response.ok) {
        throw new Error(`Search API Error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('LangSearch API Error:', error);
      throw new Error('Search failed. Please try again.');
    }
  }
}

export const openRouterAPI = new OpenRouterAPI();
export const langSearchAPI = new LangSearchAPI();