'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Button,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Alert,
  AlertTitle
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  TrendingUp,
  Speed,
  Memory,
  Storage,
  CloudQueue,
  Security,
  Assessment,
  Menu as MenuIcon,
  Notifications,
  AccountCircle,
  Search,
  Settings,
  Map,
  Sensors,
  Warning,
  Analytics,
  Build,
  CloudDone,
  MonitorHeart,
  Shield,
  Report,
  Group,
  FilePresent,
  Timeline,
  LocationOn,
  Emergency,
  Science,
  Engineering,
  HealthAndSafety,
  Backup,
  Update,
  BugReport,
  Help,
  School,
  Palette,
  Code,
  Visibility,
  Domain,
  Storage as StorageIcon,
  NetworkCheck,
  DataUsage,
  SystemUpdate,
  Tune,
  FilterList,
  Refresh
} from '@mui/icons-material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import AdvancedAnalytics from './AdvancedAnalytics';
import SafetyManagement from './SafetyManagement';
import InfrastructureMonitoring from './InfrastructureMonitoring';

// Enhanced data structures
const systemMetrics = {
  systemHealth: 94.5,
  uptime: 99.8,
  responseTime: 245,
  throughput: 1250,
  errorRate: 0.02,
  cpuUsage: 68.3,
  memoryUsage: 72.1,
  diskUsage: 45.8,
  networkLatency: 12,
  activeUsers: 1247,
  totalSensors: 156,
  alertsActive: 3,
  maintenanceScheduled: 7,
  securityScore: 95
};

const realTimeData = Array.from({ length: 24 }, (_, i) => ({
  hour: i,
  requests: Math.floor(Math.random() * 1000) + 500,
  errors: Math.floor(Math.random() * 50),
  responseTime: Math.floor(Math.random() * 200) + 100,
  cpuUsage: Math.floor(Math.random() * 40) + 40,
  memoryUsage: Math.floor(Math.random() * 30) + 50
}));

const sensorData = [
  { id: 1, name: 'Temperature Sensor A1', location: 'Building A - Floor 1', status: 'Active', value: '23.5°C', lastUpdate: '2 min ago' },
  { id: 2, name: 'Pressure Sensor B2', location: 'Building B - Floor 2', status: 'Warning', value: '1.2 bar', lastUpdate: '1 min ago' },
  { id: 3, name: 'Flow Sensor C3', location: 'Building C - Basement', status: 'Active', value: '45.2 L/min', lastUpdate: '30 sec ago' },
  { id: 4, name: 'pH Sensor D4', location: 'Treatment Plant', status: 'Critical', value: '6.8 pH', lastUpdate: '5 min ago' },
  { id: 5, name: 'Turbidity Sensor E5', location: 'Reservoir', status: 'Active', value: '0.5 NTU', lastUpdate: '1 min ago' }
];

const alertsData = [
  { id: 1, type: 'Critical', message: 'pH levels below threshold in Treatment Plant', time: '2 min ago', severity: 'error' },
  { id: 2, type: 'Warning', message: 'High pressure detected in Building B', time: '5 min ago', severity: 'warning' },
  { id: 3, type: 'Info', message: 'Scheduled maintenance reminder', time: '10 min ago', severity: 'info' }
];

const performanceData = [
  { subject: 'Performance', A: 85, fullMark: 100 },
  { subject: 'Reliability', A: 92, fullMark: 100 },
  { subject: 'Security', A: 95, fullMark: 100 },
  { subject: 'Scalability', A: 78, fullMark: 100 },
  { subject: 'Usability', A: 88, fullMark: 100 },
  { subject: 'Maintainability', A: 82, fullMark: 100 }
];

const ComprehensiveDashboard: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, category: 'main' },
    { text: 'Analytics', icon: <Analytics />, category: 'main' },
    { text: 'Sensors', icon: <Sensors />, category: 'monitoring' },
    { text: 'Maps', icon: <Map />, category: 'monitoring' },
    { text: 'Safety', icon: <HealthAndSafety />, category: 'safety' },
    { text: 'Maintenance', icon: <Build />, category: 'maintenance' },
    { text: 'Reports', icon: <Report />, category: 'reports' },
    { text: 'Users', icon: <Group />, category: 'admin' },
    { text: 'Settings', icon: <Settings />, category: 'admin' },
    { text: 'Security', icon: <Shield />, category: 'security' },
    { text: 'Cloud', icon: <CloudDone />, category: 'infrastructure' },
    { text: 'Monitoring', icon: <MonitorHeart />, category: 'infrastructure' },
    { text: 'Files', icon: <FilePresent />, category: 'data' },
    { text: 'Documentation', icon: <School />, category: 'support' },
    { text: 'Help Desk', icon: <Help />, category: 'support' }
  ];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const sensorColumns: GridColDef[] = [
    { field: 'name', headerName: 'Sensor Name', width: 200 },
    { field: 'location', headerName: 'Location', width: 200 },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === 'Active' ? 'success' :
            params.value === 'Warning' ? 'warning' : 'error'
          }
          size="small"
        />
      )
    },
    { field: 'value', headerName: 'Current Value', width: 130 },
    { field: 'lastUpdate', headerName: 'Last Update', width: 120 }
  ];

  const renderTabContent = () => {
    switch (selectedTab) {
      case 0:
        return (
          <>
            {/* Alerts Section */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              {alertsData.map((alert) => (
                <Grid item xs={12} md={4} key={alert.id}>
                  <Alert severity={alert.severity as any}>
                    <AlertTitle>{alert.type}</AlertTitle>
                    {alert.message} — <strong>{alert.time}</strong>
                  </Alert>
                </Grid>
              ))}
            </Grid>

            {/* Key Metrics Cards */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              {[
                { title: 'System Health', value: `${systemMetrics.systemHealth}%`, icon: <Speed />, color: 'primary' },
                { title: 'Active Sensors', value: systemMetrics.totalSensors, icon: <Sensors />, color: 'success' },
                { title: 'Active Users', value: systemMetrics.activeUsers, icon: <Group />, color: 'info' },
                { title: 'Security Score', value: `${systemMetrics.securityScore}%`, icon: <Shield />, color: 'secondary' },
                { title: 'Uptime', value: `${systemMetrics.uptime}%`, icon: <TrendingUp />, color: 'success' },
                { title: 'Response Time', value: `${systemMetrics.responseTime}ms`, icon: <NetworkCheck />, color: 'warning' }
              ].map((metric, index) => (
                <Grid item xs={12} sm={6} md={2} key={index}>
                  <Card sx={{ height: '100%' }}>
                    <CardContent>
                      <Box display="flex" alignItems="center" mb={1}>
                        <Box sx={{ color: `${metric.color}.main`, mr: 1 }}>
                          {metric.icon}
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          {metric.title}
                        </Typography>
                      </Box>
                      <Typography variant="h4" color={`${metric.color}.main`}>
                        {metric.value}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Charts Section */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              {/* Real-time Performance Chart */}
              <Grid item xs={12} lg={8}>
                <Paper sx={{ p: 2, height: 400 }}>
                  <Typography variant="h6" gutterBottom>
                    Real-Time System Performance
                  </Typography>
                  <ResponsiveContainer width="100%" height={320}>
                    <LineChart data={realTimeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" tickFormatter={(value) => `${value}:00`} />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="requests" stroke="#8884d8" name="Requests" />
                      <Line yAxisId="left" type="monotone" dataKey="errors" stroke="#ff7300" name="Errors" />
                      <Line yAxisId="right" type="monotone" dataKey="responseTime" stroke="#82ca9d" name="Response Time (ms)" />
                    </LineChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>

              {/* System Performance Radar */}
              <Grid item xs={12} lg={4}>
                <Paper sx={{ p: 2, height: 400 }}>
                  <Typography variant="h6" gutterBottom>
                    System Quality Metrics
                  </Typography>
                  <ResponsiveContainer width="100%" height={320}>
                    <RadarChart data={performanceData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Score" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                    </RadarChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
            </Grid>

            {/* Sensor Data Table */}
            <Grid item xs={12} sx={{ mb: 3 }}>
              <Paper sx={{ p: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6">
                    Sensor Monitoring Dashboard
                  </Typography>
                  <Box display="flex" gap={1}>
                    <Button startIcon={<Refresh />} size="small">Refresh</Button>
                    <Button startIcon={<FilterList />} size="small">Filter</Button>
                    <Button startIcon={<Tune />} size="small">Configure</Button>
                  </Box>
                </Box>
                <Box sx={{ height: 400, width: '100%' }}>
                  <DataGrid
                    rows={sensorData}
                    columns={sensorColumns}
                    initialState={{
                      pagination: { paginationModel: { page: 0, pageSize: 10 } }
                    }}
                    pageSizeOptions={[5, 10, 20]}
                    checkboxSelection
                    disableRowSelectionOnClick
                  />
                </Box>
              </Paper>
            </Grid>
          </>
        );
      case 1:
        return (
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Monitoring Systems</Typography>
            <Typography>Advanced monitoring and sensor management systems will be displayed here.</Typography>
          </Paper>
        );
      case 2:
        return <AdvancedAnalytics />;
      case 3:
        return <SafetyManagement />;
      case 4:
        return (
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Maintenance Management</Typography>
            <Typography>Maintenance scheduling and management tools will be displayed here.</Typography>
          </Paper>
        );
      case 5:
        return <InfrastructureMonitoring />;
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* App Bar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setDrawerOpen(!drawerOpen)}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            HydroSix Comprehensive System Dashboard
          </Typography>
          
          <TextField
            size="small"
            placeholder="Search..."
            sx={{ 
              mr: 2,
              '& .MuiOutlinedInput-root': {
                color: 'white',
                '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                '&.Mui-focused fieldset': { borderColor: 'white' }
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'white' }} />
                </InputAdornment>
              )
            }}
          />
          
          <IconButton color="inherit">
            <Badge badgeContent={alertsData.length} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          
          <IconButton
            color="inherit"
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            <Avatar sx={{ width: 32, height: 32 }}>A</Avatar>
          </IconButton>
          
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem>Profile</MenuItem>
            <MenuItem>Settings</MenuItem>
            <Divider />
            <MenuItem>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="persistent"
        anchor="left"
        open={drawerOpen}
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
            mt: 8
          }
        }}
      >
        <List>
          {menuItems.map((item, index) => (
            <ListItem button key={index}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          ml: drawerOpen ? 0 : -30,
          transition: 'margin 0.3s'
        }}
      >
        <Container maxWidth="xl">
          {/* Tabs */}
          <Paper sx={{ mb: 3 }}>
            <Tabs value={selectedTab} onChange={handleTabChange} variant="scrollable">
              <Tab label="Overview" />
              <Tab label="Monitoring" />
              <Tab label="Analytics" />
              <Tab label="Safety" />
              <Tab label="Maintenance" />
              <Tab label="Infrastructure" />
            </Tabs>
          </Paper>

          {/* Tab Content */}
          {renderTabContent()}

          {/* Additional Feature Cards - Only show on Overview tab */}
          {selectedTab === 0 && (
            <Grid container spacing={3}>
              {[
                { title: 'Emergency Management', desc: 'Disaster response and emergency action plans', icon: <Emergency />, color: 'error' },
                { title: 'Predictive Analytics', desc: 'AI-powered insights and forecasting', icon: <Science />, color: 'primary' },
                { title: 'Compliance Tracking', desc: 'Regulatory compliance and audit trails', icon: <Assessment />, color: 'info' },
                { title: 'Asset Management', desc: 'Equipment lifecycle and maintenance', icon: <Engineering />, color: 'warning' },
                { title: 'Data Integration', desc: 'Multi-source data aggregation', icon: <DataUsage />, color: 'success' },
                { title: 'System Updates', desc: 'Automated deployment and updates', icon: <SystemUpdate />, color: 'secondary' }
              ].map((feature, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card sx={{ height: '100%', cursor: 'pointer', '&:hover': { elevation: 4 } }}>
                    <CardContent>
                      <Box display="flex" alignItems="center" mb={2}>
                        <Box sx={{ color: `${feature.color}.main`, mr: 2 }}>
                          {feature.icon}
                        </Box>
                        <Typography variant="h6">{feature.title}</Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {feature.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>
    </Box>
  );
};

export default ComprehensiveDashboard;