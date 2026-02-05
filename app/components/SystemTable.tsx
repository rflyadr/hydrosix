'use client';

import React from 'react';
import { Paper, Typography, Chip, Box } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { systemComponents } from './data';

const SystemTable: React.FC = () => {
  const columns: GridColDef[] = [
    {
      field: 'component',
      headerName: 'Component',
      width: 200,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight="bold">
          {params.value}
        </Typography>
      )
    },
    {
      field: 'feature',
      headerName: 'Feature',
      width: 250,
      renderCell: (params) => (
        <Typography variant="body2">
          {params.value}
        </Typography>
      )
    },
    {
      field: 'priority',
      headerName: 'Priority',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'High' ? 'error' : params.value === 'Medium' ? 'warning' : 'default'}
          size="small"
        />
      )
    },
    {
      field: 'category',
      headerName: 'Category',
      width: 150,
      renderCell: (params) => (
        <Chip
          label={params.value}
          variant="outlined"
          size="small"
        />
      )
    },
    {
      field: 'qualityAttribute',
      headerName: 'Quality',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color="primary"
          variant="outlined"
          size="small"
        />
      )
    },
    {
      field: 'accuracy',
      headerName: 'Accuracy',
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" fontFamily="monospace">
          {params.value}
        </Typography>
      )
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 180,
      renderCell: (params) => (
        <Typography variant="body2" color="text.secondary">
          {params.value}
        </Typography>
      )
    }
  ];

  const rows = systemComponents.map((component, index) => ({
    id: index,
    ...component
  }));

  return (
    <Paper sx={{ p: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">
          System Components Overview
        </Typography>
        <Box display="flex" gap={1}>
          <Chip label={`${rows.length} Total`} variant="outlined" />
          <Chip 
            label={`${rows.filter(r => r.priority === 'High').length} High Priority`} 
            color="error" 
            variant="outlined" 
          />
        </Box>
      </Box>
      <Box sx={{ height: 400, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 10 }
            }
          }}
          pageSizeOptions={[5, 10, 20]}
          checkboxSelection
          disableRowSelectionOnClick
          sx={{
            '& .MuiDataGrid-cell': {
              borderBottom: '1px solid #f0f0f0'
            },
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#f5f5f5',
              fontWeight: 'bold'
            }
          }}
        />
      </Box>
    </Paper>
  );
};

export default SystemTable;