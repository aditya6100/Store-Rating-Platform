import React, { useState, useEffect } from 'react';
import type { GridPaginationModel } from '@mui/x-data-grid';
import storeService, { type Store } from '../../services/storeService';
import ratingService from '../../services/ratingService';
import { Alert, Box, Button, TextField, Typography, Modal, Rating, Grid, CircularProgress, Pagination } from '@mui/material';
import { useDebounce } from 'use-debounce';
import StarIcon from '@mui/icons-material/Star';
import StoreCard from '../../components/StoreCard';
import { UserRole } from '../../types/user';
import { useAuth } from '../../hooks/useAuth';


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

const StoreListPage: React.FC = () => {
    const { user } = useAuth(); // Get current user from auth context
    const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 5 });
    const [rowCount, setRowCount] = useState(0);
    const [rows, setRows] = useState<Store[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [nameFilter, setNameFilter] = useState('');
    const [addressFilter, setAddressFilter] = useState('');
    const [debouncedNameFilter] = useDebounce(nameFilter, 500);
    const [debouncedAddressFilter] = useDebounce(addressFilter, 500);

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedStore, setSelectedStore] = useState<Store | null>(null);
    const [ratingValue, setRatingValue] = useState<number | null>(2.5);

    const fetchData = async () => {
        setLoading(true);
        try {
            const params = {
                offset: paginationModel.page * paginationModel.pageSize,
                limit: paginationModel.pageSize,
                name: debouncedNameFilter,
                address: debouncedAddressFilter,
            };
            const { rows: newRows, rowCount: newRowCount } = await storeService.getStores(params);
            setRows(newRows);
            setRowCount(newRowCount);
        } catch (err) {
            setError('Failed to fetch stores.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [paginationModel, debouncedNameFilter, debouncedAddressFilter]);

    const handleRateClick = (store: Store) => {
        setSelectedStore(store);
        setRatingValue(store.userSubmittedRating || 2.5);
        setModalOpen(true);
    };

    const handleModalClose = () => {
        setModalOpen(false);
        setSelectedStore(null);
    };

    const handleRatingSubmit = async () => {
        if (selectedStore && ratingValue !== null) { // Ensure ratingValue is not null
            try {
                if (selectedStore.userRatingId) {
                    // User has an existing rating, so update it
                    await ratingService.updateRating(selectedStore.userRatingId, {
                        rating: ratingValue,
                    });
                } else {
                    // No existing rating, so create a new one
                    await ratingService.createRating({
                        storeId: selectedStore.id,
                        rating: ratingValue,
                    });
                }
                handleModalClose();
                fetchData(); // Refetch data to show the new/updated rating
            } catch (err: any) {
                if (err.response?.status === 409) {
                    alert("You have already rated this store. Please modify your existing rating.");
                } else {
                    alert("Failed to submit rating.");
                }
            }
        }
    };

    return (
        <Box sx={{ p: 2 }}> {/* Use Box for overall padding/layout */}
            <Typography variant="h4" gutterBottom>Stores</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <Box sx={{ mb: 2, display: 'flex', gap: 2 }}>
                <TextField label="Filter by Name" value={nameFilter} onChange={(e) => setNameFilter(e.target.value)} />
                <TextField label="Filter by Address" value={addressFilter} onChange={(e) => setAddressFilter(e.target.value)} />
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <Grid container spacing={2}>
                    {rows.length === 0 && !loading && !error ? (
                        <Typography sx={{ mt: 2, ml: 2 }}>No stores found.</Typography>
                    ) : (
                        rows.map((store) => (
                            <Grid item key={store.id} xs={12} sm={6} md={4} lg={3}>
                                <StoreCard
                                    store={store}
                                    userRole={user?.role as UserRole} // Pass the current user's role
                                    onRateClick={handleRateClick}
                                />
                            </Grid>
                        ))
                    )}
                </Grid>
            )}

            {/* Pagination controls */}
            {rows.length > 0 && !loading && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <Pagination
                        count={Math.ceil(rowCount / paginationModel.pageSize)}
                        page={paginationModel.page + 1}
                        onChange={(event, value) => setPaginationModel(prev => ({ ...prev, page: value - 1 }))}
                        color="primary"
                    />
                </Box>
            )}

            <Modal open={modalOpen} onClose={handleModalClose}>
                <Box sx={style}>
                    <Typography variant="h6">Rate {selectedStore?.name}</Typography>
                    <Rating
                        name="simple-controlled"
                        value={ratingValue}
                        precision={0.5}
                        onChange={(_event, newValue) => {
                            setRatingValue(newValue);
                        }}
                    />
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                        <Button onClick={handleModalClose}>Cancel</Button>
                        <Button onClick={handleRatingSubmit} variant="contained">Submit</Button>
                    </Box>
                </Box>
            </Modal>
        </Box>
    );
};

export default StoreListPage;
