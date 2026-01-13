import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Container maxWidth="md" sx={{ mt: 8, textAlign: 'center' }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Welcome to the Store Rating Platform!
      </Typography>
      <Typography variant="h6" component="p" color="text.secondary" paragraph>
        Discover and rate your favorite stores, or manage your own stores and their ratings.
      </Typography>
      <Box sx={{ mt: 4 }}>
        {!isAuthenticated ? (
          <>
            <Button
              variant="contained"
              color="primary"
              size="large"
              component={RouterLink}
              to="/login"
              sx={{ mr: 2 }}
            >
              Login
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              component={RouterLink}
              to="/register"
            >
              Register
            </Button>
          </>
        ) : (
          <Button
            variant="contained"
            color="primary"
            size="large"
            component={RouterLink}
            to="/stores"
          >
            View Stores
          </Button>
        )}
      </Box>
    </Container>
  );
};

export default HomePage;
