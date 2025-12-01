// --- Core Enums ---

export enum UserMode {
  INDIVIDUAL = 'INDIVIDUAL',
  CORPORATE = 'CORPORATE'
}

export enum Platform {
  YOUTUBE = 'YOUTUBE',
  LINKEDIN = 'LINKEDIN',
  // Future: TWITTER, INSTAGRAM
}

// --- Data Models ---

export interface Workspace {
  id: string;
  user_id: string;
  name: string;
  mode: UserMode;
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  preferred_workspace_id?: string;
}

export interface AnalyticsSnapshot {
  timestamp: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  engagementRate: number;
}

export interface SocialAccount {
  id: string;
  workspace_id: string;
  platform: Platform;
  connected: boolean;
  username: string;
  lastSync: string;
}

// --- Adapter Interface (The "Blood") ---

export interface SocialAdapter {
  platform: Platform;
  authenticate(): Promise<boolean>;
  fetchAnalytics(startDate: Date, endDate: Date): Promise<AnalyticsSnapshot[]>;
  getAccountDetails(): Promise<SocialAccount>;
}

// --- UI Types ---

export interface DashboardMetric {
  label: string;
  value: string | number;
  change: number; // Percentage change
  trend: 'up' | 'down' | 'neutral';
}