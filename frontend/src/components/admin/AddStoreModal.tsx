import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Modal, Box, TextField, Button, Typography, Alert } from '@mui/material';
import storeService from '../../services/storeService'; // Corrected path

interface AddStoreModalProps {
  open: boolean;
  onClose: () => void;
  onStoreAdded: () => void; // Callback to refresh the list
}

// Validation Schema for adding a store
const schema = yup.object().shape({
  name: yup.string().required('Store Name is required'),
  email: yup.string().email('Must be a valid email address').required('Store Email is required'),
  address: yup.string().required('Address is required').max(400, 'Address cannot exceed 400 characters'),
  ownerEmail: yup.string().email('Must be a valid owner email address').required('Owner Email is required'),
});

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const AddStoreModal: React.FC<AddStoreModalProps> = ({ open, onClose, onStoreAdded }) => {
  const { register, handleSubmit, formState: { errors }, setError, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    try {
      await storeService.createStore(data);
      onStoreAdded(); // Refresh the list
      onClose(); // Close the modal
      reset(); // Clear form fields
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to add store. Check owner email and store details.';
      setError('root.serverError', { type: 'custom', message });
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6">Add New Store</Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
          {errors.root?.serverError && <Alert severity="error">{errors.root.serverError.message}</Alert>}
          <TextField
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
            label="Store Name"
            fullWidth
            margin="normal"
          />
          <TextField
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
            label="Store Email"
            fullWidth
            margin="normal"
          />
          <TextField
            {...register('address')}
            error={!!errors.address}
            helperText={errors.address?.message}
            label="Address"
            fullWidth
            margin="normal"
          />
          <TextField
            {...register('ownerEmail')}
            error={!!errors.ownerEmail}
            helperText={errors.ownerEmail?.message}
            label="Owner Email"
            fullWidth
            margin="normal"
          />
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
            <Button onClick={onClose} sx={{ mr: 1 }}>Cancel</Button>
            <Button type="submit" variant="contained">Add Store</Button>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default AddStoreModal;
