import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import userService from '../../services/userService';
import { Modal, Box, TextField, Button, Typography, Alert, Select, MenuItem, InputLabel, FormControl } from '@mui/material';

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(20).max(60),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required').min(8).max(16).matches(/(?=.*[A-Z])(?=.*[!@#$%^&*])/),
  address: yup.string().required('Address is required').max(400),
  role: yup.string().required('Role is required'),
});

interface AddUserModalProps {
  open: boolean;
  onClose: () => void;
  onUserAdded: () => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ open, onClose, onUserAdded }) => {
  const { control, register, handleSubmit, formState: { errors }, setError, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    try {
      await userService.createUser(data);
      reset();
      onUserAdded();
      onClose();
    } catch (err: any) {
      setError('root.serverError', { type: 'custom', message: err.response?.data?.message || 'Failed to create user.' });
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6">Add New User</Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
          {errors.root?.serverError && <Alert severity="error">{errors.root.serverError.message}</Alert>}
          <TextField {...register('name')} error={!!errors.name} helperText={errors.name?.message} label="Full Name" fullWidth margin="normal" />
          <TextField {...register('email')} error={!!errors.email} helperText={errors.email?.message} label="Email" fullWidth margin="normal" />
          <TextField {...register('password')} error={!!errors.password} helperText={errors.password?.message} label="Password" type="password" fullWidth margin="normal" />
          <TextField {...register('address')} error={!!errors.address} helperText={errors.address?.message} label="Address" fullWidth margin="normal" />
          <FormControl fullWidth margin="normal">
            <InputLabel>Role</InputLabel>
            <Controller
              name="role"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <Select {...field} error={!!errors.role}>
                  <MenuItem value="NORMAL_USER">Normal User</MenuItem>
                  <MenuItem value="STORE_OWNER">Store Owner</MenuItem>
                  <MenuItem value="SYSTEM_ADMIN">System Administrator</MenuItem>
                </Select>
              )}
            />
          </FormControl>
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained">Add User</Button>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default AddUserModal;
