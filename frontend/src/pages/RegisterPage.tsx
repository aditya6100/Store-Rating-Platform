import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import authService from '../services/authService';
import { Container, Box, TextField, Button, Typography, Alert } from '@mui/material';

// Validation Schema matching the backend DTO
const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(20, 'Name must be at least 20 characters').max(60, 'Name cannot exceed 60 characters'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().required('Password is required').min(8, 'Password must be 8-16 characters').max(16, 'Password must be 8-16 characters').matches(/(?=.*[A-Z])(?=.*[!@#$%^&*])/, 'Password must include an uppercase letter and a special character.'),
  address: yup.string().required('Address is required').max(400, 'Address cannot exceed 400 characters'),
});

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setError } = useForm({
    resolver: yupResolver(schema),
  });
  const [successMessage, setSuccessMessage] = React.useState('');

  const onSubmit = async (data: any) => {
    try {
      await authService.register(data);
      setSuccessMessage('Registration successful! Please proceed to login.');
      setTimeout(() => {
        navigate('/login');
      }, 3000); // Redirect after 3 seconds
    } catch (err: any) {
      const message = err.response?.data?.message || 'An unknown error occurred.';
      setError('root.serverError', { type: 'custom', message });
    }
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h5">
          Sign Up
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1 }}>
          {errors.root?.serverError && (
            <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
              {errors.root.serverError.message}
            </Alert>
          )}
          {successMessage && (
            <Alert severity="success" sx={{ width: '100%', mb: 2 }}>
              {successMessage}
            </Alert>
          )}
          <TextField
            margin="normal"
            required
            fullWidth
            label="Full Name"
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Email Address"
            autoComplete="email"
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
            {...register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Address"
            {...register('address')}
            error={!!errors.address}
            helperText={errors.address?.message}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign Up
          </Button>
          <Typography variant="body2" align="center">
            Already have an account?{' '}
            <RouterLink to="/login">
              Sign In
            </RouterLink>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default RegisterPage;
