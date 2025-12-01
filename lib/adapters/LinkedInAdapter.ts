import { SocialAdapter, Platform, AnalyticsSnapshot, SocialAccount } from '../../types';
import { MOCK_DELAY_MS } from '../../constants';

export class LinkedInAdapter implements SocialAdapter {
  platform = Platform.LINKEDIN;

  async authenticate(): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY_MS));
    return true;
  }

  async getAccountDetails(): Promise<SocialAccount> {
    return {
      id: 'li-456',
      workspace_id: 'ws-1',
      platform: Platform.LINKEDIN,
      connected: true,
      username: 'Jane Doe (CEO)',
      lastSync: new Date().toISOString(),
    };
  }

  async fetchAnalytics(startDate: Date, endDate: Date): Promise<AnalyticsSnapshot[]> {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY_MS));

    const data: AnalyticsSnapshot[] = [];
    const days = 7;
    
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (days - i));
      
      // LinkedIn typically has lower raw volume but higher value per engagement
      const baseViews = 400 + Math.floor(Math.random() * 200);
      
      data.push({
        timestamp: date.toISOString(),
        views: baseViews,
        likes: Math.floor(baseViews * 0.05),
        comments: Math.floor(baseViews * 0.01),
        shares: Math.floor(baseViews * 0.02),
        engagementRate: 0.08
      });
    }

    return data;
  }
}