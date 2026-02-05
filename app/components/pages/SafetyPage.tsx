'use client';

import React from 'react';
import {
  Box,
  Typography
} from '@mui/material';
import SafetyManagement from '../SafetyManagement';

const SafetyPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Safety Management System
      </Typography>
      <SafetyManagement />
    </Box>
  );
};

export default SafetyPage;