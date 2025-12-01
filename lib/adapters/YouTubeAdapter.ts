import { SocialAdapter, Platform, AnalyticsSnapshot, SocialAccount } from '../../types';
import { MOCK_DELAY_MS } from '../../constants';

export class YouTubeAdapter implements SocialAdapter {
  platform = Platform.YOUTUBE;

  async authenticate(): Promise<boolean> {
    // In real app: Trigger OAuth2 flow via Supabase Auth or direct API
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY_MS));
    return true;
  }

  async getAccountDetails(): Promise<SocialAccount> {
    // Mock data
    return {
      id: 'yt-123',
      workspace_id: 'ws-1',
      platform: Platform.YOUTUBE,
      connected: true,
      username: 'TechStart Official',
      lastSync: new Date().toISOString(),
    };
  }

  async fetchAnalytics(startDate: Date, endDate: Date): Promise<AnalyticsSnapshot[]> {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY_MS));
    
    // Mocking time-series data
    const data: AnalyticsSnapshot[] = [];
    const days = 7;
    
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (days - i));
      
      // Random variance for realistic looking charts
      const baseViews = 1200 + Math.floor(Math.random() * 500);
      
      data.push({
        timestamp: date.toISOString(),
        views: baseViews,
        likes: Math.floor(baseViews * 0.1),
        comments: Math.floor(baseViews * 0.02),
        shares: Math.floor(baseViews * 0.05),
        engagementRate: 0.17 // 17%
      });
    }

    return data;
  }
}