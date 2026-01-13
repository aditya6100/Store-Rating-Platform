import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import authService from '../services/authService';
import { Container, Box, TextField, Button, Typography, Alert } from '@mui/material';

// Validation Schema
const schema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().required('Password is required'),
});

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors }, setError } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    try {
      const { accessToken, refreshToken } = await authService.login(data);
      login(accessToken, refreshToken);
      navigate('/');
    } catch (err: any) {
      const message = err.response?.data?.message || 'An unknown error occurred.';
      setError('root.serverError', { type: 'custom', message });
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}> {/* Added margin-top for consistency */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          p: 3, // Added padding
          boxShadow: 3, // Added shadow for card-like appearance
          borderRadius: 2, // Rounded corners
          bgcolor: 'background.paper', // Background color
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 1 }}> {/* More prominent title */}
          Welcome Back!
        </Typography>
        <Typography variant="body1" component="p" color="text.secondary" sx={{ mb: 3 }}>
          Login as Admin, Store Owner, or Normal User.
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1, width: '100%' }}> {/* Full width form */}
          {errors.root?.serverError && (
            <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
              {errors.root.serverError.message}
            </Alert>
          )}
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            autoComplete="email"
            autoFocus
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
            {...register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign In
          </Button>
          <Typography variant="body2" align="center">
            Don't have an account?{' '}
            <RouterLink to="/register">
              Sign Up
            </RouterLink>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default LoginPage;
