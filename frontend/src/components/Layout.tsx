import React from 'react';
import { Outlet, useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';

const Layout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <RouterLink to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Store Ratings
            </RouterLink>
          </Typography>

          {user && (
            <>
              {user.role === 'SYSTEM_ADMIN' && (
                <>
                  <Button color="inherit" component={RouterLink} to="/admin/dashboard">Dashboard</Button>
                  <Button color="inherit" component={RouterLink} to="/admin/users">Users</Button>
                  <Button color="inherit" component={RouterLink} to="/admin/stores">Stores</Button>
                </>
              )}
              {user.role === 'STORE_OWNER' && (
                <Button color="inherit" component={RouterLink} to="/owner/dashboard">My Dashboard</Button>
              )}
              {user.role === 'NORMAL_USER' && (
                <Button color="inherit" component={RouterLink} to="/stores">Stores</Button>
              )}
               <Button color="inherit" component={RouterLink} to="/update-password">Update Password</Button>
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
};

export default Layout;
