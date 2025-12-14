
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'cpu' | 'cloud' | 'globe' | 'shield' | 'terminal' | 'book';
}

export interface TaskSuggestion {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  isError?: boolean;
  taskSuggestion?: TaskSuggestion;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  created: string;
  status: 'active' | 'revoked';
}

export enum ViewState {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD',
  AI_AGENT = 'AI_AGENT',
  LOGIN = 'LOGIN'
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  azureCredits: number;
  plan: 'Starter' | 'Pro' | 'Enterprise';
}