import React, { useEffect, useState, useMemo } from 'react';
import { UserMode, Platform, AnalyticsSnapshot } from '../types';
import { YouTubeAdapter } from '../lib/adapters/YouTubeAdapter';
import { LinkedInAdapter } from '../lib/adapters/LinkedInAdapter';
import MetricCard from './MetricCard';
import DataExporter from './DataExporter';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface DashboardProps {
  mode: UserMode;
}

const Dashboard: React.FC<DashboardProps> = ({ mode }) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Record<Platform, AnalyticsSnapshot[]>>({
    [Platform.YOUTUBE]: [],
    [Platform.LINKEDIN]: []
  });

  // Instantiate Adapters
  const adapters = useMemo(() => [new YouTubeAdapter(), new LinkedInAdapter()], []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const now = new Date();
      const past = new Date();
      past.setDate(now.getDate() - 7);

      try {
        const results = await Promise.all(
          adapters.map(adapter => adapter.fetchAnalytics(past, now))
        );
        
        setData({
          [Platform.YOUTUBE]: results[0],
          [Platform.LINKEDIN]: results[1]
        });
      } catch (e) {
        console.error("Failed to fetch analytics", e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [adapters]);

  // Aggregation Logic based on Mode
  const aggregatedStats = useMemo(() => {
    const allSnapshots = Object.values(data).flat() as AnalyticsSnapshot[];
    
    const totalViews = allSnapshots.reduce((acc, curr) => acc + curr.views, 0);
    const totalLikes = allSnapshots.reduce((acc, curr) => acc + curr.likes, 0);
    
    return {
      views: totalViews,
      likes: totalLikes,
      engagement: ((totalLikes / (totalViews || 1)) * 100).toFixed(1)
    };
  }, [data]);

  const chartData = useMemo(() => {
    const yt = data[Platform.YOUTUBE];
    return yt.map((snapshot, index) => {
       const dateLabel = new Date(snapshot.timestamp).toLocaleDateString(undefined, { weekday: 'short' });
       const liSnapshot = data[Platform.LINKEDIN][index] || { views: 0 };
       
       return {
         name: dateLabel,
         YouTube: snapshot.views,
         LinkedIn: liSnapshot.views
       };
    });
  }, [data]);

  if (loading) {
    return (
      <div className="flex h-full w-full items-center justify-center text-secondary animate-pulse space-x-2">
        <div className="w-2 h-2 bg-secondary rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-secondary rounded-full animate-bounce delay-75"></div>
        <div className="w-2 h-2 bg-secondary rounded-full animate-bounce delay-150"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-border pb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-primary">Dashboard</h2>
          <p className="text-sm text-secondary mt-1">
            {mode === UserMode.CORPORATE ? 'Corporate Workspace' : 'Personal Workspace'} • Overview
          </p>
        </div>
        <div className="flex items-center gap-2">
           <DataExporter data={data} />
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard 
          metric={{
            label: mode === UserMode.CORPORATE ? "Total Impressions" : "Total Views",
            value: aggregatedStats.views,
            change: 12.5,
            trend: 'up'
          }} 
        />
        <MetricCard 
          metric={{
            label: "Total Engagement",
            value: aggregatedStats.likes,
            change: 8.2,
            trend: 'up'
          }} 
        />
        <MetricCard 
          metric={{
            label: "Avg. Engagement Rate",
            value: `${aggregatedStats.engagement}%`,
            change: -2.1,
            trend: 'down'
          }} 
        />
      </div>

      {/* Main Chart */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div>
            <CardTitle>Platform Performance</CardTitle>
            <CardDescription>Views per platform over last 7 days</CardDescription>
          </div>
          <div className="flex gap-4 text-xs font-medium">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-600"></span> 
              <span className="text-secondary">YouTube</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span> 
              <span className="text-secondary">LinkedIn</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#a1a1aa', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#a1a1aa', fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#27272a', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fafafa' }}
                  itemStyle={{ fontSize: 12 }}
                />
                <Bar dataKey="YouTube" fill="#dc2626" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="LinkedIn" fill="#2563eb" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Feed / Recent Activity Placeholders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
           <CardHeader>
             <CardTitle className="text-base">Recent Alerts</CardTitle>
           </CardHeader>
           <CardContent className="space-y-3">
              <div className="text-sm p-3 bg-red-500/10 border border-red-500/20 text-red-200 rounded-md flex items-center justify-between">
                <span>Engagement spike detected on YouTube</span>
                <span className="text-xs opacity-60">2m ago</span>
              </div>
              <div className="text-sm p-3 bg-blue-500/10 border border-blue-500/20 text-blue-200 rounded-md flex items-center justify-between">
                <span>LinkedIn post ready for approval</span>
                <span className="text-xs opacity-60">1h ago</span>
              </div>
           </CardContent>
        </Card>
        
        <Card>
           <CardHeader>
             <CardTitle className="text-base">Unified Inbox</CardTitle>
           </CardHeader>
           <CardContent>
             <div className="flex flex-col gap-4">
                <div className="flex gap-3">
                   <div className="w-8 h-8 rounded-full bg-secondary/20 flex-shrink-0"></div>
                   <div>
                      <p className="text-xs text-secondary mb-1">@user123 • YouTube</p>
                      <p className="text-sm">Is this open source? I'd love to contribute.</p>
                   </div>
                </div>
                <div className="h-px bg-border w-full"></div>
                <div className="flex gap-3">
                   <div className="w-8 h-8 rounded-full bg-secondary/20 flex-shrink-0"></div>
                   <div>
                      <p className="text-xs text-secondary mb-1">Jane Smith • LinkedIn</p>
                      <p className="text-sm">Great insights on the new quarter!</p>
                   </div>
                </div>
             </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;