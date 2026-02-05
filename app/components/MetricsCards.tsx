'use client';

import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip
} from '@mui/material';
import {
  Speed,
  AccessTime,
  Error,
  TrendingUp,
  Computer,
  Memory
} from '@mui/icons-material';
import { performanceMetrics } from './data';

const MetricsCards: React.FC = () => {
  const metrics = [
    {
      title: 'Response Time',
      value: `${performanceMetrics.responseTime}ms`,
      icon: <AccessTime />,
      color: 'primary',
      trend: 'down',
      trendValue: '12%'
    },
    {
      title: 'Throughput',
      value: `${performanceMetrics.throughput}/s`,
      icon: <Speed />,
      color: 'success',
      trend: 'up',
      trendValue: '8%'
    },
    {
      title: 'Error Rate',
      value: `${performanceMetrics.errorRate}%`,
      icon: <Error />,
      color: 'error',
      trend: 'down',
      trendValue: '3%'
    },
    {
      title: 'CPU Usage',
      value: `${performanceMetrics.cpuUsage}%`,
      icon: <Computer />,
      color: 'warning',
      trend: 'up',
      trendValue: '5%'
    },
    {
      title: 'Memory Usage',
      value: `${performanceMetrics.memoryUsage}%`,
      icon: <Memory />,
      color: 'info',
      trend: 'stable',
      trendValue: '1%'
    },
    {
      title: 'System Health',
      value: `${performanceMetrics.systemHealth}%`,
      icon: <TrendingUp />,
      color: 'success',
      trend: 'up',
      trendValue: '2%'
    }
  ];

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'success';
      case 'down': return 'error';
      default: return 'default';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗';
      case 'down': return '↘';
      default: return '→';
    }
  };

  return (
    <Box display="flex" flexWrap="wrap" gap={2}>
      {metrics.map((metric, index) => (
        <Box key={index} sx={{ flex: '1 1 200px', minWidth: '200px' }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                <Box sx={{ color: `${metric.color}.main` }}>
                  {metric.icon}
                </Box>
                <Chip
                  label={`${getTrendIcon(metric.trend)} ${metric.trendValue}`}
                  size="small"
                  color={getTrendColor(metric.trend) as any}
                  variant="outlined"
                />
              </Box>
              <Typography variant="h5" component="div" color={`${metric.color}.main`}>
                {metric.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {metric.title}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      ))}
    </Box>
  );
};

export default MetricsCards;