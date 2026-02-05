'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  TextField,
  InputAdornment,
  Collapse,
  ListSubheader
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Analytics,
  Sensors,
  Map,
  HealthAndSafety,
  Build,
  Report,
  Group,
  Settings,
  Shield,
  CloudDone,
  MonitorHeart,
  FilePresent,
  School,
  Help,
  Menu as MenuIcon,
  Notifications,
  Search,
  ExpandLess,
  ExpandMore,
  Assessment,
  Timeline,
  Storage,
  NetworkCheck,
  Security,
  Emergency,
  Science,
  Engineering
} from '@mui/icons-material';

// Import page components
import OverviewPage from './pages/OverviewPage';
import MonitoringPage from './pages/MonitoringPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SafetyPage from './pages/SafetyPage';
import MaintenancePage from './pages/MaintenancePage';
import InfrastructurePage from './pages/InfrastructurePage';
import ReportsPage from './pages/ReportsPage';

interface MenuItem {
  id: string;
  text: string;
  icon: React.ReactNode;
  category?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { id: 'overview', text: 'Overview', icon: <DashboardIcon /> },
  { 
    id: 'monitoring', 
    text: 'Monitoring', 
    icon: <MonitorHeart />,
    children: [
      { id: 'sensors', text: 'Sensors', icon: <Sensors /> },
      { id: 'maps', text: 'Maps', icon: <Map /> },
      { id: 'realtime', text: 'Real-time Data', icon: <Timeline /> }
    ]
  },
  { 
    id: 'analytics', 
    text: 'Analytics', 
    icon: <Analytics />,
    children: [
      { id: 'performance', text: 'Performance', icon: <Assessment /> },
      { id: 'predictive', text: 'Predictive', icon: <Science /> },
      { id: 'reports', text: 'Reports', icon: <Report /> }
    ]
  },
  { id: 'safety', text: 'Safety Management', icon: <HealthAndSafety /> },
  { 
    id: 'maintenance', 
    text: 'Maintenance', 
    icon: <Build />,
    children: [
      { id: 'scheduled', text: 'Scheduled', icon: <Build /> },
      { id: 'emergency', text: 'Emergency', icon: <Emergency /> }
    ]
  },
  { 
    id: 'infrastructure', 
    text: 'Infrastructure', 
    icon: <CloudDone />,
    children: [
      { id: 'cloud', text: 'Cloud Services', icon: <CloudDone /> },
      { id: 'network', text: 'Network', icon: <NetworkCheck /> },
      { id: 'storage', text: 'Storage', icon: <Storage /> }
    ]
  },
  { 
    id: 'admin', 
    text: 'Administration', 
    icon: <Settings />,
    children: [
      { id: 'users', text: 'Users', icon: <Group /> },
      { id: 'security', text: 'Security', icon: <Shield /> },
      { id: 'settings', text: 'Settings', icon: <Settings /> }
    ]
  },
  { 
    id: 'support', 
    text: 'Support', 
    icon: <Help />,
    children: [
      { id: 'docs', text: 'Documentation', icon: <School /> },
      { id: 'help', text: 'Help Desk', icon: <Help /> }
    ]
  }
];

const DashboardLayout: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [selectedPage, setSelectedPage] = useState('overview');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [expandedItems, setExpandedItems] = useState<string[]>(['monitoring', 'analytics']);

  const handleMenuClick = (itemId: string, hasChildren: boolean = false) => {
    if (hasChildren) {
      setExpandedItems(prev => 
        prev.includes(itemId) 
          ? prev.filter(id => id !== itemId)
          : [...prev, itemId]
      );
    } else {
      setSelectedPage(itemId);
    }
  };

  const renderMenuItem = (item: MenuItem, depth: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isSelected = selectedPage === item.id;

    return (
      <React.Fragment key={item.id}>
        <ListItemButton
          selected={isSelected}
          onClick={() => handleMenuClick(item.id, hasChildren)}
          sx={{ 
            pl: 2 + depth * 2,
            borderRadius: 1,
            mx: 1,
            mb: 0.5
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            {item.icon}
          </ListItemIcon>
          <ListItemText primary={item.text} />
          {hasChildren && (isExpanded ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>
        {hasChildren && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children!.map(child => renderMenuItem(child, depth + 1))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  const renderPageContent = () => {
    switch (selectedPage) {
      case 'overview':
        return <OverviewPage />;
      case 'monitoring':
      case 'sensors':
      case 'maps':
      case 'realtime':
        return <MonitoringPage activeTab={selectedPage === 'monitoring' ? 'sensors' : selectedPage as 'sensors' | 'maps' | 'realtime'} />;
      case 'analytics':
      case 'performance':
      case 'predictive':
      case 'reports':
        return <AnalyticsPage activeTab={selectedPage === 'analytics' ? 'performance' : selectedPage as 'performance' | 'predictive' | 'reports'} />;
      case 'safety':
        return <SafetyPage />;
      case 'maintenance':
      case 'scheduled':
      case 'emergency':
        return <MaintenancePage activeTab={selectedPage === 'maintenance' ? 'scheduled' : selectedPage as 'scheduled' | 'emergency'} />;
      case 'infrastructure':
      case 'cloud':
      case 'network':
      case 'storage':
        return <InfrastructurePage activeTab={selectedPage === 'infrastructure' ? 'cloud' : selectedPage as 'cloud' | 'network' | 'storage'} />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar 
        position="fixed" 
        sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: 'background.paper',
          color: 'text.primary'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setDrawerOpen(!drawerOpen)}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            HydroSix System Dashboard
          </Typography>
          
          <TextField
            size="small"
            placeholder="Search..."
            sx={{ 
              mr: 2,
              width: 300,
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
                '& fieldset': { border: 'none' },
                '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.08)' },
                '&.Mui-focused': { backgroundColor: 'background.paper' }
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              )
            }}
          />
          
          <IconButton color="inherit" sx={{ mr: 1 }}>
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          
          <IconButton
            color="inherit"
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
              A
            </Avatar>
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
          width: 280,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 280,
            boxSizing: 'border-box',
            mt: 8
          }
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="body2" className="drawer-text" sx={{ mb: 2, fontWeight: 600 }}>
            NAVIGATION
          </Typography>
          <List>
            {menuItems.map(item => renderMenuItem(item))}
          </List>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          ml: drawerOpen ? 0 : -35,
          transition: 'margin 0.3s ease',
          backgroundColor: 'background.default',
          minHeight: 'calc(100vh - 64px)'
        }}
      >
        <Container maxWidth="xl">
          {renderPageContent()}
        </Container>
      </Box>
    </Box>
  );
};

export default DashboardLayout;