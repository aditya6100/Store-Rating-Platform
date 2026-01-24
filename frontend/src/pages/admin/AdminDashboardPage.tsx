import React, { useEffect, useState } from 'react';
import adminService from '../../services/adminService';
import storeService, { type Store } from '../../services/storeService'; // Import storeService and Store type
import { Grid, Card, CardContent, Typography, CircularProgress, Alert, Box } from '@mui/material'; // Import Box
import StoreCard from '../../components/StoreCard'; // Import StoreCard
import { UserRole } from '../../types/user'; // Import UserRole
import { useAuth } from '../../hooks/useAuth'; // Import useAuth


interface DashboardStats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
}

const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth(); // Get current user for role
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loadingStats, setLoadingStats] = useState<boolean>(true); // Rename for clarity
  const [errorStats, setErrorStats] = useState<string | null>(null); // Rename for clarity

  const [stores, setStores] = useState<Store[]>([]);
  const [loadingStores, setLoadingStores] = useState<boolean>(true);
  const [errorStores, setErrorStores] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoadingStats(true);
        const data = await adminService.getDashboardStats();
        setStats(data);
        setErrorStats(null);
      } catch (err: any) {
        setErrorStats(err.response?.data?.message || 'Failed to fetch dashboard statistics.');
      } finally {
        setLoadingStats(false);
      }
    };

    const fetchStores = async () => {
      try {
        setLoadingStores(true);
        const params = { limit: 6 }; // Fetch a small number of stores for the dashboard
        const { rows: newStores } = await storeService.getStores(params);
        setStores(newStores);
        setErrorStores(null);
      } catch (err: any) {
        setErrorStores(err.response?.data?.message || 'Failed to fetch stores for dashboard.');
      } finally {
        setLoadingStores(false);
      }
    };

    fetchStats();
    fetchStores();
  }, []);

  if (loadingStats || loadingStores) { // Check both loading states
    return <CircularProgress />;
  }

  if (errorStats) {
    return <Alert severity="error">{errorStats}</Alert>;
  }

  return (
    <Box sx={{ p: 2 }}> {/* Add padding for overall layout */}
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}> {/* Add margin bottom */}
        <Grid item xs={12} sm={4} component={Grid as any}> {/* Keep workaround for now */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="div">
                Total Users
              </Typography>
              <Typography variant="h3" color="text.secondary">
                {stats?.totalUsers}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4} component={Grid as any}> {/* Keep workaround for now */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="div">
                Total Stores
              </Typography>
              <Typography variant="h3" color="text.secondary">
                {stats?.totalStores}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4} component={Grid as any}> {/* Keep workaround for now */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="div">
                Total Ratings
              </Typography>
              <Typography variant="h3" color="text.secondary">
                {stats?.totalRatings}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}> {/* Title for stores section */}
        Recent Stores
      </Typography>
      {errorStores && <Alert severity="error">{errorStores}</Alert>}
      {loadingStores ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <CircularProgress />
          </Box>
      ) : (
          <Grid container spacing={2}>
              {stores.length === 0 && !loadingStores && !errorStores ? (
                  <Typography sx={{ mt: 2, ml: 2 }}>No recent stores found.</Typography>
              ) : (
                  stores.map((store) => (
                      <Grid item key={store.id} xs={12} sm={6} md={4} lg={3} component={Grid as any}>
                          <StoreCard
                              store={store}
                              userRole={user?.role as UserRole} // Pass the current user's role
                          />
                      </Grid>
                  ))
              )}
          </Grid>
      )}
    </Box>
  );
};

export default AdminDashboardPage;
