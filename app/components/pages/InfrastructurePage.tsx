'use client';

import React from 'react';
import { Box } from '@mui/material';
import InfrastructureMonitoring from '../InfrastructureMonitoring';

interface InfrastructurePageProps {
  activeTab: 'cloud' | 'network' | 'storage';
}

const InfrastructurePage: React.FC<InfrastructurePageProps> = ({ activeTab }) => {
  return (
    <Box>
      <InfrastructureMonitoring />
    </Box>
  );
};

export default InfrastructurePage;