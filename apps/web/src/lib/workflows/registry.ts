import {
  Bot,
  Globe,
  Mail,
  MessageCircle,
  Search,
  Send,
  Slack,
  Twitter
} from 'lucide-react';
import { fetchConnectors } from '../api/connectors';
import { Connector } from './types';

// Built-in connectors
export const BUILTIN_CONNECTORS: Connector[] = [
  // Sources
  {
    id: 'source-twitter',
    type: 'SOURCE',
    label: 'X (Twitter)',
    description: 'Trigger on new tweets or mentions',
    icon: Twitter,
    toolName: 'twitter_search',
    outputSchema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          text: { type: 'string' },
          user: { type: 'string' },
          timestamp: { type: 'string' }
        }
      }
    },
    params: [
      { name: 'query', label: 'Search Query', type: 'string', required: true },
      { name: 'interval', label: 'Check Interval (mins)', type: 'number', defaultValue: 15 }
    ]
  },
  {
    id: 'source-reddit',
    type: 'SOURCE',
    label: 'Reddit',
    description: 'Trigger on new posts in a subreddit',
    icon: Globe,
    toolName: 'reddit_search',
    outputSchema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          url: { type: 'string' },
          author: { type: 'string' },
          subreddit: { type: 'string' },
          timestamp: { type: 'string' }
        }
      }
    },
    params: [
      { name: 'subreddit', label: 'Subreddit', type: 'string', required: true },
      { name: 'limit', label: 'Post Limit', type: 'number', defaultValue: 10 }
    ]
  },
  {
    id: 'source-google-search',
    type: 'SOURCE',
    label: 'Google Search',
    description: 'Trigger on new search results',
    icon: Search,
    toolName: 'google_search',
    outputSchema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          link: { type: 'string' },
          snippet: { type: 'string' }
        }
      }
    },
    params: [
      { name: 'query', label: 'Search Query', type: 'string', required: true }
    ]
  },

  // Processing / AI
  {
    id: 'process-openai',
    type: 'TRANSFORM',
    label: 'OpenAI Chat',
    description: 'Generate text using GPT-4',
    icon: Bot,
    toolName: 'openai_chat',
    outputSchema: {
      type: 'object',
      properties: {
        response: { type: 'string' }
      }
    },
    params: [
      { name: 'prompt', label: 'System Prompt', type: 'string', required: true },
      { name: 'model', label: 'Model', type: 'select', options: [
        { label: 'GPT-4o', value: 'gpt-4o' },
        { label: 'GPT-3.5 Turbo', value: 'gpt-3.5-turbo' }
      ], defaultValue: 'gpt-4o' }
    ]
  },

  // Actions
  {
    id: 'action-whatsapp',
    type: 'ACTION',
    label: 'WhatsApp',
    description: 'Send a WhatsApp message',
    icon: MessageCircle,
    toolName: 'whatsapp_send',
    outputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        messageId: { type: 'string' }
      }
    },
    params: [
      { name: 'phoneNumber', label: 'Phone Number', type: 'string', required: true },
      { name: 'message', label: 'Message', type: 'string', required: true }
    ]
  },
  {
    id: 'action-gmail',
    type: 'ACTION',
    label: 'Gmail',
    description: 'Send an email',
    icon: Mail,
    toolName: 'gmail_send',
    outputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        messageId: { type: 'string' }
      }
    },
    params: [
      { name: 'to', label: 'To Email', type: 'string', required: true },
      { name: 'subject', label: 'Subject', type: 'string', required: true },
      { name: 'body', label: 'Body', type: 'string', required: true }
    ]
  },
  {
    id: 'action-telegram',
    type: 'ACTION',
    label: 'Telegram',
    description: 'Send a Telegram message',
    icon: Send,
    toolName: 'telegram_send',
    outputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        messageId: { type: 'string' }
      }
    },
    params: [
      { name: 'chatId', label: 'Chat ID', type: 'string', required: true },
      { name: 'message', label: 'Message', type: 'string', required: true }
    ]
  },
  {
    id: 'action-slack',
    type: 'ACTION',
    label: 'Slack',
    description: 'Send a message to a Slack channel',
    icon: Slack,
    toolName: 'slack_send',
    outputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        messageId: { type: 'string' }
      }
    },
    params: [
      { name: 'channel', label: 'Channel Name', type: 'string', required: true },
      { name: 'message', label: 'Message', type: 'string', required: true }
    ]
  }
];

// Fetch all connectors (built-in + custom from API)
export async function getAllConnectors(): Promise<Connector[]> {
  try {
    const apiConnectors = await fetchConnectors();
    // Convert API connectors to workflow connectors with default icon
    const { Settings2 } = await import('lucide-react');
    const customConnectors: Connector[] = apiConnectors.map(c => ({
      id: c.id,
      type: c.type,
      label: c.name,
      description: c.description || '',
      icon: Settings2, // Default icon for custom connectors
      params: c.params,
      toolName: c.id,
      outputSchema: c.outputSchema,
    }));
    return [...BUILTIN_CONNECTORS, ...customConnectors];
  } catch (error) {
    console.error('Failed to fetch custom connectors:', error);
    return BUILTIN_CONNECTORS;
  }
}

export const getConnector = (id: string, connectors: Connector[] = BUILTIN_CONNECTORS) => 
  connectors.find(c => c.id === id);
