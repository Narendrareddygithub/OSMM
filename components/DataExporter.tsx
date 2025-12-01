import React from 'react';
import { AnalyticsSnapshot, Platform } from '../types';

interface DataExporterProps {
  data: Record<Platform, AnalyticsSnapshot[]>;
  filename?: string;
}

const DataExporter: React.FC<DataExporterProps> = ({ data, filename = 'osmm-export.csv' }) => {
  
  const handleExport = () => {
    // 1. Flatten data
    const rows: any[] = [];
    
    Object.entries(data).forEach(([platform, snapshots]) => {
      (snapshots as AnalyticsSnapshot[]).forEach(snap => {
        rows.push({
          platform,
          date: new Date(snap.timestamp).toLocaleDateString(),
          views: snap.views,
          likes: snap.likes,
          comments: snap.comments,
          shares: snap.shares,
          engagement_rate: (snap.engagementRate * 100).toFixed(2) + '%'
        });
      });
    });

    if (rows.length === 0) {
      alert("No data to export");
      return;
    }

    // 2. Convert to CSV
    const headers = Object.keys(rows[0]);
    const csvContent = [
      headers.join(','), // Header row
      ...rows.map(row => headers.map(header => row[header]).join(',')) // Data rows
    ].join('\n');

    // 3. Trigger Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-secondary hover:text-primary border border-border rounded-md transition-colors hover:bg-surface"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
      Export CSV
    </button>
  );
};

export default DataExporter;