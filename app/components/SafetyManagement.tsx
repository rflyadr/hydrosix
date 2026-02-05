'use client';

import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Card,
    CardContent,
    Alert,
    AlertTitle,
    Button,
    Chip,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    LinearProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem
} from '@mui/material';
import {
    Warning,
    Emergency,
    HealthAndSafety,
    Security,
    Report,
    CheckCircle,
    Error,
    Info,
    Phone,
    LocationOn,
    Person,
    Schedule,
    Assessment
} from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const safetyMetrics = {
    overallScore: 92,
    incidentsFree: 45,
    complianceRate: 98,
    trainingComplete: 87,
    emergencyReadiness: 95
};

const incidentData = [
    { month: 'Jan', minor: 2, major: 0, critical: 0 },
    { month: 'Feb', minor: 1, major: 1, critical: 0 },
    { month: 'Mar', minor: 3, major: 0, critical: 0 },
    { month: 'Apr', minor: 0, major: 0, critical: 0 },
    { month: 'May', minor: 1, major: 0, critical: 0 },
    { month: 'Jun', minor: 2, major: 0, critical: 1 }
];

const riskAssessment = [
    { area: 'Chemical Storage', risk: 'High', score: 85, color: '#ff7300' },
    { area: 'Electrical Systems', risk: 'Medium', score: 70, color: '#ffc658' },
    { area: 'Water Treatment', risk: 'Low', score: 95, color: '#82ca9d' },
    { area: 'Emergency Exits', risk: 'Low', score: 98, color: '#82ca9d' },
    { area: 'Fire Safety', risk: 'Medium', score: 75, color: '#ffc658' }
];

const emergencyContacts = [
    { name: 'Emergency Services', number: '911', type: 'Emergency' },
    { name: 'Safety Manager', number: '+1-555-0123', type: 'Internal' },
    { name: 'Facility Manager', number: '+1-555-0124', type: 'Internal' },
    { name: 'Environmental Agency', number: '+1-555-0125', type: 'Regulatory' }
];

const SafetyManagement: React.FC = () => {
    const [emergencyDialogOpen, setEmergencyDialogOpen] = useState(false);
    const [incidentDialogOpen, setIncidentDialogOpen] = useState(false);

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4">
                    Safety Management System
                </Typography>
                <Button
                    variant="contained"
                    color="error"
                    startIcon={<Emergency />}
                    onClick={() => setEmergencyDialogOpen(true)}
                    size="large"
                >
                    EMERGENCY ALERT
                </Button>
            </Box>

            {/* Safety Status Overview */}
            <Box sx={{ mb: 3 }}>
                <Alert severity="success" sx={{ mb: 2 }}>
                    <AlertTitle>System Status: SAFE</AlertTitle>
                    All safety systems operational. {safetyMetrics.incidentsFree} days without incidents.
                </Alert>

                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }}>
                    {[
                        { title: 'Overall Safety Score', value: `${safetyMetrics.overallScore}%`, icon: <HealthAndSafety />, color: 'success' },
                        { title: 'Days Incident-Free', value: safetyMetrics.incidentsFree, icon: <CheckCircle />, color: 'success' },
                        { title: 'Compliance Rate', value: `${safetyMetrics.complianceRate}%`, icon: <Assessment />, color: 'primary' },
                        { title: 'Training Complete', value: `${safetyMetrics.trainingComplete}%`, icon: <Person />, color: 'warning' },
                        { title: 'Emergency Readiness', value: `${safetyMetrics.emergencyReadiness}%`, icon: <Emergency />, color: 'error' }
                    ].map((metric, index) => (
                        <Card key={index}>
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
                    ))}
                </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                    {/* Incident Tracking */}
                    <Box sx={{ flex: '2 1 600px', minWidth: 0 }}>
                        <Paper sx={{ p: 2, height: 400 }}>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                <Typography variant="h6">Incident Tracking (6 Months)</Typography>
                                <Button
                                    variant="outlined"
                                    startIcon={<Report />}
                                    onClick={() => setIncidentDialogOpen(true)}
                                >
                                    Report Incident
                                </Button>
                            </Box>
                            <ResponsiveContainer width="100%" height={320}>
                                <BarChart data={incidentData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="minor" fill="#ffc658" name="Minor" />
                                    <Bar dataKey="major" fill="#ff7300" name="Major" />
                                    <Bar dataKey="critical" fill="#d32f2f" name="Critical" />
                                </BarChart>
                            </ResponsiveContainer>
                        </Paper>
                    </Box>

                    {/* Risk Assessment */}
                    <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
                        <Paper sx={{ p: 2, height: 400 }}>
                            <Typography variant="h6" gutterBottom>
                                Risk Assessment by Area
                            </Typography>
                            <Box sx={{ mt: 2 }}>
                                {riskAssessment.map((area, index) => (
                                    <Box key={index} sx={{ mb: 3 }}>
                                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                            <Typography variant="body2">{area.area}</Typography>
                                            <Chip
                                                label={area.risk}
                                                size="small"
                                                color={area.risk === 'High' ? 'error' : area.risk === 'Medium' ? 'warning' : 'success'}
                                            />
                                        </Box>
                                        <LinearProgress
                                            variant="determinate"
                                            value={area.score}
                                            sx={{
                                                height: 8,
                                                borderRadius: 4,
                                                '& .MuiLinearProgress-bar': {
                                                    backgroundColor: area.color
                                                }
                                            }}
                                        />
                                        <Typography variant="caption" color="text.secondary">
                                            Safety Score: {area.score}%
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Paper>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                    {/* Emergency Contacts */}
                    <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Emergency Contacts
                            </Typography>
                            <List>
                                {emergencyContacts.map((contact, index) => (
                                    <ListItem key={index}>
                                        <ListItemIcon>
                                            <Phone color={contact.type === 'Emergency' ? 'error' : 'primary'} />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={contact.name}
                                            secondary={`${contact.number} - ${contact.type}`}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    </Box>

                    {/* Safety Procedures */}
                    <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Emergency Procedures
                            </Typography>
                            <List>
                                {[
                                    { title: 'Fire Emergency', status: 'Updated', icon: <Warning color="error" /> },
                                    { title: 'Chemical Spill', status: 'Updated', icon: <Warning color="warning" /> },
                                    { title: 'Evacuation Plan', status: 'Review Due', icon: <Info color="info" /> },
                                    { title: 'Medical Emergency', status: 'Updated', icon: <HealthAndSafety color="success" /> }
                                ].map((procedure, index) => (
                                    <ListItem key={index}>
                                        <ListItemIcon>{procedure.icon}</ListItemIcon>
                                        <ListItemText
                                            primary={procedure.title}
                                            secondary={procedure.status}
                                        />
                                        <Chip
                                            label={procedure.status === 'Updated' ? 'Current' : 'Action Required'}
                                            size="small"
                                            color={procedure.status === 'Updated' ? 'success' : 'warning'}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    </Box>
                </Box>
            </Box>

            {/* Emergency Alert Dialog */}
            <Dialog open={emergencyDialogOpen} onClose={() => setEmergencyDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle sx={{ bgcolor: 'error.main', color: 'white' }}>
                    <Emergency sx={{ mr: 1 }} />
                    EMERGENCY ALERT
                </DialogTitle>
                <DialogContent sx={{ mt: 2 }}>
                    <FormControl fullWidth sx={{ mb: 2 }}>
                        <InputLabel>Emergency Type</InputLabel>
                        <Select label="Emergency Type">
                            <MenuItem value="fire">Fire</MenuItem>
                            <MenuItem value="chemical">Chemical Spill</MenuItem>
                            <MenuItem value="medical">Medical Emergency</MenuItem>
                            <MenuItem value="security">Security Breach</MenuItem>
                            <MenuItem value="other">Other</MenuItem>
                        </Select>
                    </FormControl>
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Emergency Description"
                        placeholder="Describe the emergency situation..."
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Location"
                        placeholder="Specific location of emergency"
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEmergencyDialogOpen(false)}>Cancel</Button>
                    <Button variant="contained" color="error">SEND ALERT</Button>
                </DialogActions>
            </Dialog>

            {/* Incident Report Dialog */}
            <Dialog open={incidentDialogOpen} onClose={() => setIncidentDialogOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>Report Safety Incident</DialogTitle>
                <DialogContent>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mt: 1 }}>
                        <FormControl fullWidth>
                            <InputLabel>Incident Type</InputLabel>
                            <Select label="Incident Type">
                                <MenuItem value="minor">Minor</MenuItem>
                                <MenuItem value="major">Major</MenuItem>
                                <MenuItem value="critical">Critical</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField fullWidth label="Date & Time" type="datetime-local" InputLabelProps={{ shrink: true }} />
                        <TextField fullWidth label="Location" placeholder="Where did the incident occur?" sx={{ gridColumn: '1 / -1' }} />
                        <TextField
                            fullWidth
                            multiline
                            rows={4}
                            label="Incident Description"
                            placeholder="Provide detailed description of the incident..."
                            sx={{ gridColumn: '1 / -1' }}
                        />
                        <TextField
                            fullWidth
                            multiline
                            rows={3}
                            label="Immediate Actions Taken"
                            placeholder="What actions were taken immediately after the incident?"
                            sx={{ gridColumn: '1 / -1' }}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setIncidentDialogOpen(false)}>Cancel</Button>
                    <Button variant="contained">Submit Report</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default SafetyManagement;