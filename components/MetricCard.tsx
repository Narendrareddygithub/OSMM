import React from 'react';
import { DashboardMetric } from '../types';
import { Card, CardContent } from './ui/card';

interface MetricCardProps {
  metric: DashboardMetric;
}

const MetricCard: React.FC<MetricCardProps> = ({ metric }) => {
  const isPositive = metric.trend === 'up';
  const isNeutral = metric.trend === 'neutral';

  return (
    <Card className="bg-surface/50 hover:bg-surface transition-colors duration-200 group border-border/50 hover:border-border">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm font-medium text-secondary group-hover:text-primary transition-colors">
            {metric.label}
          </h3>
          <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
            isNeutral ? 'text-gray-500 bg-gray-500/10' :
            isPositive ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'
          }`}>
            {isPositive ? '+' : ''}{metric.change}%
          </span>
        </div>
        <div className="text-2xl font-semibold text-primary tracking-tight">
          {metric.value.toLocaleString()}
        </div>
      </CardContent>
    </Card>
  );
};

export default MetricCard;