import React, { useState, useEffect, useCallback } from 'react'; // Add useCallback
import type { GridFilterModel, GridPaginationModel, GridSortModel } from '@mui/x-data-grid';
import storeService, { type Store } from '../../services/storeService';
import { Alert, Box, Button, TextField, Typography, Grid, CircularProgress, Pagination } from '@mui/material';
import { useDebounce } from 'use-debounce';
import StoreCard from '../../components/StoreCard';
import { UserRole } from '../../types/user';
import { useAuth } from '../../hooks/useAuth';
import AddStoreModal from '../../components/admin/AddStoreModal'; // Import AddStoreModal

const AdminStoresPage: React.FC = () => {
    const { user } = useAuth(); // Get current user from auth context
    const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 5 });
    const [queryOptions] = useState({
        sortModel: [] as GridSortModel,
        filterModel: { items: [] } as GridFilterModel,
    });
    const [rowCount, setRowCount] = useState(0);
    const [rows, setRows] = useState<Store[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Filtering
    const [nameFilter, setNameFilter] = useState('');
    const [addressFilter, setAddressFilter] = useState('');
    const [ownerEmailFilter, setOwnerEmailFilter] = useState(''); // New filter for owner email
    const [debouncedNameFilter] = useDebounce(nameFilter, 500);
    const [debouncedAddressFilter] = useDebounce(addressFilter, 500);
    const [debouncedOwnerEmailFilter] = useDebounce(ownerEmailFilter, 500); // Debounced owner email filter

    // Modal state
    const [modalOpen, setModalOpen] = useState(false); // Add modal state

    const fetchData = useCallback(async () => { // Wrap fetchData in useCallback
        setLoading(true);
        try {
            const params = {
                offset: paginationModel.page * paginationModel.pageSize,
                limit: paginationModel.pageSize,
                sortBy: queryOptions.sortModel[0]?.field,
                sortOrder: queryOptions.sortModel[0]?.sort,
                name: debouncedNameFilter,
                address: debouncedAddressFilter,
                ownerEmail: debouncedOwnerEmailFilter, // Include new filter param
            };
            const { rows: newRows, rowCount: newRowCount } = await storeService.getStores(params);
            setRows(newRows);
            setRowCount(newRowCount);
        } catch (err) {
            setError('Failed to fetch stores.');
        } finally {
            setLoading(false);
        }
    }, [paginationModel, queryOptions.sortModel, debouncedNameFilter, debouncedAddressFilter, debouncedOwnerEmailFilter]);


    useEffect(() => {
        fetchData();
    }, [fetchData]); // Add fetchData to useEffect dependencies


    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h4" gutterBottom>Store Management</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <Box sx={{ mb: 2, display: 'flex', gap: 2 }}>
                <TextField label="Filter by Name" value={nameFilter} onChange={(e) => setNameFilter(e.target.value)} />
                <TextField label="Filter by Address" value={addressFilter} onChange={(e) => setAddressFilter(e.target.value)} />
                <TextField label="Filter by Owner Email" value={ownerEmailFilter} onChange={(e) => setOwnerEmailFilter(e.target.value)} />
                 <Button variant="contained" onClick={() => setModalOpen(true)}>Add Store</Button> {/* Add onClick handler */}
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

            {/* Pagination controls */}
            {rows.length > 0 && !loading && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <Pagination
                        count={Math.ceil(rowCount / paginationModel.pageSize)}
                        page={paginationModel.page + 1}
                        onChange={(_, value) => setPaginationModel(prev => ({ ...prev, page: value - 1 }))}
                        color="primary"
                    />
                </Box>
            )}
            <AddStoreModal open={modalOpen} onClose={() => setModalOpen(false)} onStoreAdded={fetchData} /> {/* Render AddStoreModal */}
        </Box>
    );
};

export default AdminStoresPage;
