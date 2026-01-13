import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import userService from '../services/userService';
import { Container, Box, TextField, Button, Typography, Alert } from '@mui/material';

// Validation Schema matching the backend DTO
const schema = yup.object().shape({
  newPassword: yup.string().required('Password is required').min(8, 'Password must be 8-16 characters').max(16, 'Password must be 8-16 characters').matches(/(?=.*[A-Z])(?=.*[!@#$%^&*])/, 'Password must include an uppercase letter and a special character.'),
  confirmPassword: yup.string().oneOf([yup.ref('newPassword')], 'Passwords must match').required('Confirm Password is required'),
});

const UpdatePasswordPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, setError, reset } = useForm({
    resolver: yupResolver(schema),
  });
  const [successMessage, setSuccessMessage] = React.useState('');

  const onSubmit = async (data: any) => {
    try {
      setSuccessMessage('');
      const message = await userService.updateOwnPassword(data.newPassword);
      setSuccessMessage(message.message || 'Password updated successfully!');
      reset();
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
          Update Password
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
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
            label="New Password"
            type="password"
            {...register('newPassword')}
            error={!!errors.newPassword}
            helperText={errors.newPassword?.message}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Confirm New Password"
            type="password"
            {...register('confirmPassword')}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Update Password
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default UpdatePasswordPage;
