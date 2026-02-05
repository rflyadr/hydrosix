'use client';
import React, { useState } from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    Card,
    CardContent,
    Chip,
    Button,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    LinearProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Tooltip,
    Switch,
    FormControlLabel
} from '@mui/material';
import {
    CloudDone,
    Storage,
    Memory,
    Speed,
    NetworkCheck,
    Security,
    Backup,
    Update,
    MonitorHeart,
    Computer,
    Router,
    DataUsage,
    PowerSettingsNew,
    Refresh,
    Settings,
    Warning,
    CheckCircle,
    Error,
    Schedule
} from '@mui/icons-material';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    Legend,
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar
} from 'recharts';
const infrastructureMetrics = {
    totalServers: 24,
    activeServers: 23,
    cloudInstances: 12,
    storageUsed: 2.4, // TB
    storageTotal: 10, // TB
    networkThroughput: 850, // Mbps
    avgResponseTime: 145, // ms
    uptime: 99.97
};
const serverData = [
    { id: 1, name: 'Web-Server-01', status: 'Running', cpu: 45, memory: 67, disk: 34, location: 'US-East' },
    { id: 2, name: 'DB-Server-01', status: 'Running', cpu: 78, memory: 82, disk: 56, location: 'US-East' },
    { id: 3, name: 'API-Server-01', status: 'Warning', cpu: 89, memory: 91, disk: 23, location: 'US-West' },
    { id: 4, name: 'Cache-Server-01', status: 'Running', cpu: 23, memory: 45, disk: 12, location: 'EU-West' },
    { id: 5, name: 'Analytics-Server-01', status: 'Maintenance', cpu: 0, memory: 0, disk: 67, location: 'Asia-Pacific' }
];
const performanceData = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    cpu: Math.floor(Math.random() * 40) + 40,
    memory: Math.floor(Math.random() * 30) + 50,
    network: Math.floor(Math.random() * 200) + 600,
    responseTime: Math.floor(Math.random() * 100) + 100
}));
const cloudServices = [
    { name: 'Compute Engine', status: 'Healthy', instances: 12, cost: '$245/month' },
    { name: 'Database Service', status: 'Healthy', instances: 3, cost: '$180/month' },
    { name: 'Storage Service', status: 'Warning', instances: 1, cost: '$95/month' },
    { name: 'Load Balancer', status: 'Healthy', instances: 2, cost: '$65/month' },
    { name: 'CDN Service', status: 'Healthy', instances: 1, cost: '$120/month' }
];
const InfrastructureMonitoring: React.FC = () => {
    const [autoRefresh, setAutoRefresh] = useState(true);
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Running':
            case 'Healthy':
                return 'success';
            case 'Warning':
                return 'warning';
            case 'Maintenance':
                return 'info';
            case 'Error':
            case 'Critical':
                return 'error';
            default:
                return 'default';
        }
    };
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Running':
            case 'Healthy':
                return <CheckCircle color="success" />;
            case 'Warning':
                return <Warning color="warning" />;
            case 'Maintenance':
                return <Schedule color="info" />;
            case 'Error':
            case 'Critical':
                return <Error color="error" />;
            default:
                return <CheckCircle />;
        }
    };
    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4">
                    Infrastructure Monitoring
                </Typography>
                <Box display="flex" alignItems="center" gap={2}>
                    <FormControlLabel
                        control={<Switch checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} />}
                        label="Auto Refresh"
                    />
                    <Button startIcon={<Refresh />} variant="outlined">
                        Refresh Now
                    </Button>
                </Box>
            </Box>
            {/* Infrastructure Overview */}
            <Box display="flex" flexWrap="wrap" gap={3} sx={{ mb: 3 }}>
                {[
                    { title: 'Total Servers', value: infrastructureMetrics.totalServers, icon: <Computer />, color: 'primary' },
                    { title: 'Active Servers', value: infrastructureMetrics.activeServers, icon: <CheckCircle />, color: 'success' },
                    { title: 'Cloud Instances', value: infrastructureMetrics.cloudInstances, icon: <CloudDone />, color: 'info' },
                    { title: 'Storage Used', value: `${infrastructureMetrics.storageUsed}/${infrastructureMetrics.storageTotal} TB`, icon: <Storage />, color: 'warning' },
                    { title: 'Network Throughput', value: `${infrastructureMetrics.networkThroughput} Mbps`, icon: <NetworkCheck />, color: 'secondary' },
                    { title: 'Avg Response Time', value: `${infrastructureMetrics.avgResponseTime}ms`, icon: <Speed />, color: 'primary' }
                ].map((metric, index) => (
                    <Box key={index} sx={{ flex: '1 1 200px', minWidth: '200px' }}>
                        <Card>
                            <CardContent>
                                <Box display="flex" alignItems="center" mb={1}>
                                    <Box sx={{ color: `${metric.color}.main`, mr: 1 }}>
                                        {metric.icon}
                                    </Box>
                                    <Typography variant="body2" color="text.secondary">
                                        {metric.title}
                                    </Typography>
                                </Box>
                                <Typography variant="h5" color={`${metric.color}.main`}>
                                    {metric.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Box>
                ))}
            </Box>
            <Box display="flex" flexWrap="wrap" gap={3}>
                {/* Performance Metrics Chart */}
                <Box sx={{ flex: '2 1 600px', minWidth: '600px' }}>
                    <Paper sx={{ p: 2, height: 400 }}>
                        <Typography variant="h6" gutterBottom>
                            Real-Time Performance Metrics
                        </Typography>
                        <ResponsiveContainer width="100%" height={320}>
                            <LineChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="hour" tickFormatter={(value) => `${value}:00`} />
                                <YAxis yAxisId="left" />
                                <YAxis yAxisId="right" orientation="right" />
                                <RechartsTooltip />
                                <Legend />
                                <Line yAxisId="left" type="monotone" dataKey="cpu" stroke="#8884d8" name="CPU %" />
                                <Line yAxisId="left" type="monotone" dataKey="memory" stroke="#82ca9d" name="Memory %" />
                                <Line yAxisId="right" type="monotone" dataKey="responseTime" stroke="#ff7300" name="Response Time (ms)" />
                            </LineChart>
                        </ResponsiveContainer>
                    </Paper>
                </Box>
                {/* System Health */}
                <Box sx={{ flex: '1 1 300px', minWidth: '300px' }}>
                    <Paper sx={{ p: 2, height: 400 }}>
                        <Typography variant="h6" gutterBottom>
                            System Health Status
                        </Typography>
                        <Box sx={{ mt: 2 }}>
                            {[
                                { component: 'Web Services', health: 98, status: 'Healthy' },
                                { component: 'Database', health: 95, status: 'Healthy' },
                                { component: 'API Gateway', health: 87, status: 'Warning' },
                                { component: 'Cache Layer', health: 99, status: 'Healthy' },
                                { component: 'File Storage', health: 92, status: 'Healthy' },
                                { component: 'Backup System', health: 85, status: 'Warning' }
                            ].map((item, index) => (
                                <Box key={index} sx={{ mb: 3 }}>
                                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                        <Typography variant="body2">{item.component}</Typography>
                                        <Chip
                                            label={item.status}
                                            size="small"
                                            color={getStatusColor(item.status) as any}
                                        />
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={item.health}
                                        sx={{ height: 8, borderRadius: 4 }}
                                        color={item.health > 95 ? 'success' : item.health > 85 ? 'warning' : 'error'}
                                    />
                                    <Typography variant="caption" color="text.secondary">
                                        Health Score: {item.health}%
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Paper>
                </Box>
                {/* Server Status Table */}
                <Box sx={{ width: '100%', mb: 3 }}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Server Status Overview
                        </Typography>
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Server Name</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>CPU Usage</TableCell>
                                        <TableCell>Memory Usage</TableCell>
                                        <TableCell>Disk Usage</TableCell>
                                        <TableCell>Location</TableCell>
                                        <TableCell>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {serverData.map((server) => (
                                        <TableRow key={server.id}>
                                            <TableCell>
                                                <Box display="flex" alignItems="center">
                                                    {getStatusIcon(server.status)}
                                                    <Typography variant="body2" sx={{ ml: 1 }}>
                                                        {server.name}
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={server.status}
                                                    size="small"
                                                    color={getStatusColor(server.status) as any}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Box display="flex" alignItems="center">
                                                    <LinearProgress
                                                        variant="determinate"
                                                        value={server.cpu}
                                                        sx={{ width: 60, mr: 1 }}
                                                        color={server.cpu > 80 ? 'error' : server.cpu > 60 ? 'warning' : 'success'}
                                                    />
                                                    <Typography variant="body2">{server.cpu}%</Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Box display="flex" alignItems="center">
                                                    <LinearProgress
                                                        variant="determinate"
                                                        value={server.memory}
                                                        sx={{ width: 60, mr: 1 }}
                                                        color={server.memory > 80 ? 'error' : server.memory > 60 ? 'warning' : 'success'}
                                                    />
                                                    <Typography variant="body2">{server.memory}%</Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Box display="flex" alignItems="center">
                                                    <LinearProgress
                                                        variant="determinate"
                                                        value={server.disk}
                                                        sx={{ width: 60, mr: 1 }}
                                                        color={server.disk > 80 ? 'error' : server.disk > 60 ? 'warning' : 'success'}
                                                    />
                                                    <Typography variant="body2">{server.disk}%</Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>{server.location}</TableCell>
                                            <TableCell>
                                                <Tooltip title="Server Settings">
                                                    <IconButton size="small">
                                                        <Settings />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Restart Server">
                                                    <IconButton size="small">
                                                        <PowerSettingsNew />
                                                    </IconButton>
                                                </Tooltip>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Box>
                {/* Cloud Services */}
                <Box sx={{ flex: '1 1 400px', minWidth: '400px' }}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Cloud Services Status
                        </Typography>
                        <List>
                            {cloudServices.map((service, index) => (
                                <ListItem key={index}>
                                    <ListItemIcon>
                                        <CloudDone color={getStatusColor(service.status) as any} />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={service.name}
                                        secondary={`${service.instances} instances • ${service.cost}`}
                                    />
                                    <Chip
                                        label={service.status}
                                        size="small"
                                        color={getStatusColor(service.status) as any}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    </Paper>
                </Box>
                {/* Network Statistics */}
                <Box sx={{ flex: '1 1 400px', minWidth: '400px' }}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Network Statistics
                        </Typography>
                        <Box sx={{ mt: 2 }}>
                            {[
                                { metric: 'Bandwidth Utilization', value: 67, unit: '%' },
                                { metric: 'Packet Loss', value: 0.02, unit: '%' },
                                { metric: 'Latency', value: 12, unit: 'ms' },
                                { metric: 'Throughput', value: 850, unit: 'Mbps' },
                                { metric: 'Active Connections', value: 1247, unit: '' }
                            ].map((stat, index) => (
                                <Box key={index} sx={{ mb: 2 }}>
                                    <Box display="flex" justifyContent="space-between" alignItems="center">
                                        <Typography variant="body2">{stat.metric}</Typography>
                                        <Typography variant="h6" color="primary">
                                            {stat.value}{stat.unit}
                                        </Typography>
                                    </Box>
                                    {stat.metric !== 'Active Connections' && (
                                        <LinearProgress
                                            variant="determinate"
                                            value={stat.metric === 'Packet Loss' ? stat.value * 50 : stat.value > 100 ? 100 : stat.value}
                                            sx={{ mt: 1, height: 6, borderRadius: 3 }}
                                            color={stat.value > 80 ? 'error' : stat.value > 60 ? 'warning' : 'success'}
                                        />
                                    )}
                                </Box>
                            ))}
                        </Box>
                    </Paper>
                </Box>
            </Box>
        </Box>
    );
};
export default InfrastructureMonitoring;