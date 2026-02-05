'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Card,
  CardContent
} from '@mui/material';
import {
  Assessment,
  Science,
  Report
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area
} from 'recharts';
import AdvancedAnalytics from '../AdvancedAnalytics';

interface AnalyticsPageProps {
  activeTab: 'performance' | 'predictive' | 'reports';
}

const performanceData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  efficiency: 75 + Math.random() * 20,
  throughput: 800 + Math.random() * 400,
  errorRate: Math.random() * 5,
  uptime: 95 + Math.random() * 5
}));

const predictiveData = [
  { month: 'Jan', predicted: 85, actual: 82 },
  { month: 'Feb', predicted: 88, actual: 86 },
  { month: 'Mar', predicted: 92, actual: 89 },
  { month: 'Apr', predicted: 87, actual: 91 },
  { month: 'May', predicted: 94, actual: 93 },
  { month: 'Jun', predicted: 91, actual: 88 }
];

const systemDistribution = [
  { name: 'Water Treatment', value: 35, color: '#0088FE' },
  { name: 'Distribution', value: 25, color: '#00C49F' },
  { name: 'Quality Control', value: 20, color: '#FFBB28' },
  { name: 'Maintenance', value: 15, color: '#FF8042' },
  { name: 'Emergency', value: 5, color: '#8884D8' }
];

const qualityMetrics = [
  { subject: 'Performance', A: 85, fullMark: 100 },
  { subject: 'Reliability', A: 92, fullMark: 100 },
  { subject: 'Security', A: 95, fullMark: 100 },
  { subject: 'Scalability', A: 78, fullMark: 100 },
  { subject: 'Usability', A: 88, fullMark: 100 },
  { subject: 'Maintainability', A: 82, fullMark: 100 }
];

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ activeTab }) => {
  if (activeTab === 'performance') {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Performance Analytics
        </Typography>

            {/* Key Performance Indicators */}
            <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
              {[
                { title: 'System Efficiency', value: '89.2%', change: '+2.1%', color: 'success' },
                { title: 'Average Throughput', value: '1,247/hr', change: '+5.3%', color: 'success' },
                { title: 'Error Rate', value: '0.02%', change: '-0.01%', color: 'success' },
                { title: 'Uptime', value: '99.8%', change: '+0.1%', color: 'success' }
              ].map((kpi, index) => (
                <Card key={index} sx={{ flex: '1 1 250px', minWidth: '250px' }}>
                  <CardContent>
                    <Typography variant="h4" color={`${kpi.color}.main`}>
                      {kpi.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {kpi.title}
                    </Typography>
                    <Typography variant="caption" color={`${kpi.color}.main`}>
                      {kpi.change} from last month
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>

            {/* Performance Trends */}
            <Box display="flex" flexWrap="wrap" gap={3}>
              <Paper sx={{ flex: '2 1 600px', p: 2, height: 400 }}>
                <Typography variant="h6" gutterBottom>
                  30-Day Performance Trends
                </Typography>
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="efficiency" stackId="1" stroke="#8884d8" fill="#8884d8" />
                    <Area type="monotone" dataKey="uptime" stackId="2" stroke="#82ca9d" fill="#82ca9d" />
                  </AreaChart>
                </ResponsiveContainer>
              </Paper>

              <Paper sx={{ flex: '1 1 300px', p: 2, height: 400 }}>
                <Typography variant="h6" gutterBottom>
                  System Distribution
                </Typography>
                <ResponsiveContainer width="100%" height={320}>
                  <PieChart>
                    <Pie
                      data={systemDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    >
                      {systemDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Box>
      </Box>
    );
  }

  if (activeTab === 'predictive') {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Predictive Analytics
        </Typography>

            <Box display="flex" flexWrap="wrap" gap={3}>
              <Paper sx={{ flex: '1 1 500px', p: 2, height: 400 }}>
                <Typography variant="h6" gutterBottom>
                  Predicted vs Actual Performance
                </Typography>
                <ResponsiveContainer width="100%" height={320}>
                  <LineChart data={predictiveData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="predicted" stroke="#8884d8" strokeDasharray="5 5" name="Predicted" />
                    <Line type="monotone" dataKey="actual" stroke="#82ca9d" name="Actual" />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>

              <Paper sx={{ flex: '1 1 400px', p: 2, height: 400 }}>
                <Typography variant="h6" gutterBottom>
                  Quality Metrics Radar
                </Typography>
                <ResponsiveContainer width="100%" height={320}>
                  <RadarChart data={qualityMetrics}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar name="Score" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </Paper>
            </Box>
      </Box>
    );
  }

  if (activeTab === 'reports') {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Analytics Reports
        </Typography>
        <AdvancedAnalytics />
      </Box>
    );
  }

  return null;
};

export default AnalyticsPage;