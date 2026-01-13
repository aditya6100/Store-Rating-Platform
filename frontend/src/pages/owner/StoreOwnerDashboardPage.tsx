import React, { useEffect, useState } from 'react';
import ownerService, { type OwnerDashboardData } from '../../services/ownerService';
import { Accordion, AccordionSummary, AccordionDetails, Typography, CircularProgress, Alert, Box } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';

const StoreOwnerDashboardPage: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<OwnerDashboardData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await ownerService.getOwnerDashboard();
        setDashboardData(data);
      } catch (err) {
        setError('Failed to fetch dashboard data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const columns: GridColDef[] = [
    { field: 'name', headerName: 'User Name', flex: 1 },
    { field: 'email', headerName: 'User Email', flex: 1 },
    { field: 'rating', headerName: 'Rating', type: 'number', flex: 0.5 },
    { field: 'comment', headerName: 'Comment', flex: 1.5 },
  ];

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Store Owner Dashboard
      </Typography>
      {dashboardData.length === 0 ? (
        <Typography>You do not own any stores or no one has rated them yet.</Typography>
      ) : (
        dashboardData.map((storeData) => (
          <Accordion key={storeData.storeId}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography sx={{ width: '33%', flexShrink: 0 }}>{storeData.storeName}</Typography>
              <Typography sx={{ color: 'text.secondary' }}>
                Average Rating: {storeData.averageRating.toFixed(2)}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="h6">Users Who Rated This Store</Typography>
              <Box style={{ height: 300, width: '100%', marginTop: 2 }}>
                <DataGrid rows={storeData.usersWhoRated} columns={columns} pageSizeOptions={[5]} />
              </Box>
            </AccordionDetails>
          </Accordion>
        ))
      )}
    </div>
  );
};

export default StoreOwnerDashboardPage;
