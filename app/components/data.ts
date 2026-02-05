export interface SystemComponent {
  apMeasurement: string;
  spatialMeasurement: string;
  accuracy: string;
  component: string;
  feature: string;
  priority: string;
  category: string;
  operation: string;
  dataType: string;
  updateType: string;
  deleteType: string;
  analytics: string;
  className: string;
  description: string;
  qualityAttribute: string;
}

export const systemComponents: SystemComponent[] = [
  {
    apMeasurement: "15",
    spatialMeasurement: "15.1",
    accuracy: "FS-H15.1",
    component: "Multi-Metric Dashboard",
    feature: "Grid-based dashboard layout",
    priority: "High",
    category: "AdvancedDashboard",
    operation: "Layout creation",
    dataType: "Layout data",
    updateType: "Layout update",
    deleteType: "Layout deletion",
    analytics: "Layout analytics",
    className: "GridLayout",
    description: "Dashboard structure",
    qualityAttribute: "Responsive design"
  },
  {
    apMeasurement: "15",
    spatialMeasurement: "15.2",
    accuracy: "FS-H15.2",
    component: "Advanced Visualization Widgets",
    feature: "3D sensor visualization",
    priority: "High",
    category: "AdvancedViz",
    operation: "",
    dataType: "3D data",
    updateType: "3D update",
    deleteType: "",
    analytics: "3D analytics",
    className: "3DSensorViz",
    description: "3D visualization",
    qualityAttribute: "Performance"
  },
  {
    apMeasurement: "15",
    spatialMeasurement: "15.3",
    accuracy: "FS-H15.3",
    component: "Real-Time Data Integration",
    feature: "WebSocket data streaming",
    priority: "High",
    category: "RealTimeData",
    operation: "Stream setup",
    dataType: "Stream data",
    updateType: "Stream config",
    deleteType: "Stream cleanup",
    analytics: "Stream analytics",
    className: "WebSocketStream",
    description: "Real-time streaming",
    qualityAttribute: "Real-time"
  },
  {
    apMeasurement: "16",
    spatialMeasurement: "16.1",
    accuracy: "FS-L16.1",
    component: "Cloud Infrastructure",
    feature: "Multi-cloud deployment support",
    priority: "Low",
    category: "Infrastructure",
    operation: "Deployment creation",
    dataType: "Deployment status",
    updateType: "Deployment update",
    deleteType: "Deployment cleanup",
    analytics: "Deployment analytics",
    className: "CloudManager",
    description: "Multi-cloud management",
    qualityAttribute: "Scalability"
  },
  {
    apMeasurement: "17",
    spatialMeasurement: "17.1",
    accuracy: "FS-L17.1",
    component: "System Maintenance",
    feature: "Scheduled maintenance management",
    priority: "Low",
    category: "Maintenance",
    operation: "Schedule creation",
    dataType: "Schedule data",
    updateType: "Schedule update",
    deleteType: "Schedule deletion",
    analytics: "Maintenance analytics",
    className: "MaintenanceScheduler",
    description: "Maintenance planning",
    qualityAttribute: "Reliability"
  }
];

export const performanceMetrics = {
  systemHealth: 94.5,
  uptime: 99.8,
  responseTime: 245,
  throughput: 1250,
  errorRate: 0.02,
  cpuUsage: 68.3,
  memoryUsage: 72.1,
  diskUsage: 45.8
};

export const realTimeData = Array.from({ length: 24 }, (_, i) => ({
  hour: i,
  requests: Math.floor(Math.random() * 1000) + 500,
  errors: Math.floor(Math.random() * 50),
  responseTime: Math.floor(Math.random() * 200) + 100
}));

export const componentDistribution = [
  { name: 'AdvancedDashboard', value: 35, color: '#8884d8' },
  { name: 'AdvancedViz', value: 25, color: '#82ca9d' },
  { name: 'RealTimeData', value: 20, color: '#ffc658' },
  { name: 'Infrastructure', value: 15, color: '#ff7300' },
  { name: 'Maintenance', value: 5, color: '#00ff00' }
];

export const priorityMetrics = {
  high: 65,
  medium: 25,
  low: 10
};

export const qualityAttributes = [
  { attribute: 'Performance', score: 85, trend: 'up' },
  { attribute: 'Reliability', score: 92, trend: 'up' },
  { attribute: 'Scalability', score: 78, trend: 'down' },
  { attribute: 'Usability', score: 88, trend: 'up' },
  { attribute: 'Security', score: 95, trend: 'stable' }
];