import React from 'react';
import { Card, CardContent, Typography, Rating, Button, Box } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import type { Store } from '../services/storeService'; // Assuming Store type is here
import { UserRole } from '../types/user'; // Assuming UserRole enum is defined in backend/src/enums/UserRole.ts

// Extend Store type for admin view
export interface AdminStoreCardData extends Store {
  ownerEmail?: string; // Add ownerEmail for admin view
}

interface StoreCardProps {
  store: Store | AdminStoreCardData;
  userRole: UserRole; // To determine what actions/info to show
  onRateClick?: (store: Store) => void;
  // onEditClick?: (store: Store) => void; // For future edit functionality
  // onDeleteClick?: (store: Store) => void; // For future delete functionality
}

const StoreCard: React.FC<StoreCardProps> = ({ store, userRole, onRateClick }) => {
  const isAdminView = userRole === UserRole.SYSTEM_ADMIN;
  const isStoreOwnerView = userRole === UserRole.STORE_OWNER;
  const isNormalUserView = userRole === UserRole.NORMAL_USER;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="h2">
          {store.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {store.address}
        </Typography>
        {isAdminView && 'ownerEmail' in store && store.ownerEmail && (
          <Typography variant="body2" color="text.secondary">
            Owner: {store.ownerEmail}
          </Typography>
        )}
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <Rating name="read-only" value={store.overallRating} precision={0.5} readOnly emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />} />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({store.overallRating?.toFixed(1) || 'N/A'})
          </Typography>
        </Box>
        {isNormalUserView && store.userSubmittedRating !== null && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <Typography variant="body2" color="text.secondary">Your Rating:</Typography>
            <Rating name="user-rating-read-only" value={store.userSubmittedRating} precision={0.5} readOnly size="small" sx={{ ml: 0.5 }} />
          </Box>
        )}
      </CardContent>
      {(isNormalUserView || isStoreOwnerView) && onRateClick && (
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <Button size="small" onClick={() => onRateClick(store as Store)} startIcon={<StarIcon />}>
            {store.userSubmittedRating !== null ? 'Modify Rating' : 'Rate Store'}
          </Button>
        </Box>
      )}
      {/* Admin actions (e.g., Edit, Delete) can be added here */}
    </Card>
  );
};

export default StoreCard;
