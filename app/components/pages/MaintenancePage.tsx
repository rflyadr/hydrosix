'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  Chip,
  Button,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  IconButton
} from '@mui/material';
import {
  CheckCircle,
  Warning,
  Error,
  PlayArrow
} from '@mui/icons-material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';

interface MaintenancePageProps {
  activeTab: 'scheduled' | 'emergency';
}

const scheduledMaintenance = [
  { id: 1, task: 'Pump A1 Inspection', location: 'Building A', scheduled: '2024-01-15', status: 'Pending', priority: 'High', progress: 0 },
  { id: 2, task: 'Filter Replacement', location: 'Treatment Plant', scheduled: '2024-01-16', status: 'In Progress', priority: 'Medium', progress: 65 },
  { id: 3, task: 'Sensor Calibration', location: 'Building B', scheduled: '2024-01-17', status: 'Completed', priority: 'Low', progress: 100 },
  { id: 4, task: 'Valve Maintenance', location: 'Distribution Center', scheduled: '2024-01-18', status: 'Pending', priority: 'High', progress: 0 },
  { id: 5, task: 'System Backup', location: 'Data Center', scheduled: '2024-01-19', status: 'Scheduled', priority: 'Medium', progress: 0 }
];

const emergencyTasks = [
  { id: 1, task: 'Pressure Relief Valve Failure', location: 'Building C', reported: '2024-01-14 14:30', severity: 'Critical', status: 'Active' },
  { id: 2, task: 'Sensor Communication Lost', location: 'Remote Station 5', reported: '2024-01-14 16:45', severity: 'High', status: 'Investigating' },
  { id: 3, task: 'Minor Leak Detection', location: 'Pipeline Section 7', reported: '2024-01-14 18:20', severity: 'Medium', status: 'Resolved' }
];

const MaintenancePage: React.FC<MaintenancePageProps> = ({ activeTab }) => {
  const maintenanceColumns: GridColDef[] = [
    { field: 'task', headerName: 'Maintenance Task', width: 200 },
    { field: 'location', headerName: 'Location', width: 150 },
    { field: 'scheduled', headerName: 'Scheduled Date', width: 120 },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === 'Completed' ? 'success' :
            params.value === 'In Progress' ? 'info' :
            params.value === 'Pending' ? 'warning' : 'default'
          }
          size="small"
        />
      )
    },
    {
      field: 'priority',
      headerName: 'Priority',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === 'High' ? 'error' :
            params.value === 'Medium' ? 'warning' : 'success'
          }
          size="small"
          variant="outlined"
        />
      )
    },
    {
      field: 'progress',
      headerName: 'Progress',
      width: 150,
      renderCell: (params) => (
        <Box sx={{ width: '100%' }}>
          <LinearProgress
            variant="determinate"
            value={params.value}
            color={params.value === 100 ? 'success' : 'primary'}
            sx={{ height: 8, borderRadius: 4 }}
          />
          <Typography variant="caption">{params.value}%</Typography>
        </Box>
      )
    }
  ];

  if (activeTab === 'scheduled') {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Scheduled Maintenance
        </Typography>

            {/* Maintenance Overview */}
            <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
              {[
                { title: 'Total Tasks', value: '24', color: 'primary' },
                { title: 'Completed', value: '18', color: 'success' },
                { title: 'In Progress', value: '4', color: 'info' },
                { title: 'Overdue', value: '2', color: 'error' }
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

            {/* Maintenance Schedule Table */}
            <Paper sx={{ p: 2 }}>
              <Box sx={{ height: 500, width: '100%' }}>
                <DataGrid
                  rows={scheduledMaintenance}
                  columns={maintenanceColumns}
                  initialState={{
                    pagination: { paginationModel: { page: 0, pageSize: 10 } }
                  }}
                  pageSizeOptions={[5, 10, 20]}
                  checkboxSelection
                  disableRowSelectionOnClick
                />
              </Box>
            </Paper>
      </Box>
    );
  }

  if (activeTab === 'emergency') {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Emergency Response
        </Typography>

            {/* Emergency Status Overview */}
            <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
              {[
                { title: 'Active Emergencies', value: '2', color: 'error' },
                { title: 'Under Investigation', value: '1', color: 'warning' },
                { title: 'Resolved Today', value: '3', color: 'success' },
                { title: 'Response Time Avg', value: '12 min', color: 'info' }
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

            {/* Emergency Tasks List */}
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Active Emergency Tasks
              </Typography>
              <List>
                {emergencyTasks.map((task) => (
                  <ListItem key={task.id} divider>
                    <ListItemIcon>
                      {task.severity === 'Critical' ? <Error color="error" /> :
                       task.severity === 'High' ? <Warning color="warning" /> :
                       <CheckCircle color="success" />}
                    </ListItemIcon>
                    <ListItemText
                      primary={task.task}
                      secondary={`${task.location} • Reported: ${task.reported}`}
                    />
                    <Box sx={{ mr: 2 }}>
                      <Chip
                        label={task.severity}
                        color={
                          task.severity === 'Critical' ? 'error' :
                          task.severity === 'High' ? 'warning' : 'info'
                        }
                        size="small"
                      />
                    </Box>
                    <Box sx={{ mr: 2 }}>
                      <Chip
                        label={task.status}
                        color={
                          task.status === 'Resolved' ? 'success' :
                          task.status === 'Active' ? 'error' : 'warning'
                        }
                        size="small"
                        variant="outlined"
                      />
                    </Box>
                    <ListItemSecondaryAction>
                      <IconButton edge="end">
                        <PlayArrow />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            </Paper>
      </Box>
    );
  }

  return null;
};

export default MaintenancePage;