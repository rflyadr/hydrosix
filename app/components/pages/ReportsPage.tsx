'use client';

import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip
} from '@mui/material';
import {
  Report,
  Download,
  Schedule,
  Assessment,
  PictureAsPdf,
  TableChart,
  BarChart
} from '@mui/icons-material';

const reportTemplates = [
  { id: 1, name: 'Daily Operations Report', type: 'PDF', lastGenerated: '2024-01-14', status: 'Ready' },
  { id: 2, name: 'Weekly Performance Summary', type: 'Excel', lastGenerated: '2024-01-13', status: 'Generating' },
  { id: 3, name: 'Monthly Safety Report', type: 'PDF', lastGenerated: '2024-01-01', status: 'Ready' },
  { id: 4, name: 'Quarterly Analytics Report', type: 'PDF', lastGenerated: '2023-12-31', status: 'Ready' },
  { id: 5, name: 'System Health Dashboard', type: 'Excel', lastGenerated: '2024-01-14', status: 'Ready' }
];

const ReportsPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Reports & Analytics
      </Typography>

      {/* Report Generation Overview */}
      <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
        {[
          { title: 'Reports Generated', value: '156', color: 'primary' },
          { title: 'Scheduled Reports', value: '12', color: 'info' },
          { title: 'Custom Reports', value: '8', color: 'success' },
          { title: 'Export Formats', value: '5', color: 'warning' }
        ].map((metric, index) => (
          <Card key={index} sx={{ flex: '1 1 200px', minWidth: '200px' }}>
            <CardContent>
              <Typography variant="h4" color={`${metric.color}.main`}>
                {metric.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {metric.title}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Quick Actions */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Quick Report Generation
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={2}>
          <Button variant="contained" startIcon={<Assessment />}>
            Performance Report
          </Button>
          <Button variant="contained" startIcon={<BarChart />}>
            Analytics Summary
          </Button>
          <Button variant="contained" startIcon={<Schedule />}>
            Maintenance Report
          </Button>
          <Button variant="outlined" startIcon={<Report />}>
            Custom Report
          </Button>
        </Box>
      </Paper>

      {/* Available Reports */}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Available Reports
        </Typography>
        <List>
          {reportTemplates.map((report) => (
            <ListItem key={report.id} divider>
              <ListItemIcon>
                {report.type === 'PDF' ? <PictureAsPdf color="error" /> : <TableChart color="success" />}
              </ListItemIcon>
              <ListItemText
                primary={report.name}
                secondary={`Last generated: ${report.lastGenerated} • Format: ${report.type}`}
              />
              <Box sx={{ mr: 2 }}>
                <Chip
                  label={report.status}
                  color={
                    report.status === 'Ready' ? 'success' :
                    report.status === 'Generating' ? 'warning' : 'default'
                  }
                  size="small"
                />
              </Box>
              <ListItemSecondaryAction>
                <IconButton edge="end" disabled={report.status !== 'Ready'}>
                  <Download />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default ReportsPage;