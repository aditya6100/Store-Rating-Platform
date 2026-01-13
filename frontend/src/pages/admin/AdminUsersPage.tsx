import React, { useState, useEffect, useCallback } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef, GridPaginationModel, GridSortModel } from '@mui/x-data-grid';
import userService, { type User } from '../../services/userService';
import { Alert, Box, Button, TextField, Typography, Select, MenuItem, FormControl, InputLabel } from '@mui/material'; // Add Select, MenuItem, FormControl, InputLabel
import { useDebounce } from 'use-debounce';
import AddUserModal from '../../components/admin/AddUserModal';
import { UserRole } from '../../types/user'; // Import UserRole

const AdminUsersPage: React.FC = () => {
    const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 5 });
    const [queryOptions, setQueryOptions] = useState({
        sortModel: [] as GridSortModel,
    });
    const [rowCount, setRowCount] = useState(0);
    const [rows, setRows] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Filtering
    const [nameFilter, setNameFilter] = useState('');
    const [emailFilter, setEmailFilter] = useState('');
    const [addressFilter, setAddressFilter] = useState(''); // New Address filter
    const [roleFilter, setRoleFilter] = useState<UserRole | ''>(''); // New Role filter
    const [debouncedNameFilter] = useDebounce(nameFilter, 500);
    const [debouncedEmailFilter] = useDebounce(emailFilter, 500);
    const [debouncedAddressFilter] = useDebounce(addressFilter, 500); // Debounced Address filter
    const [debouncedRoleFilter] = useDebounce(roleFilter, 500); // Debounced Role filter
    
    // Modal state
    const [modalOpen, setModalOpen] = useState(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const params = {
                offset: paginationModel.page * paginationModel.pageSize,
                limit: paginationModel.pageSize,
                sortBy: queryOptions.sortModel[0]?.field,
                sortOrder: queryOptions.sortModel[0]?.sort,
                name: debouncedNameFilter,
                email: debouncedEmailFilter,
                address: debouncedAddressFilter, // Include Address filter param
                role: debouncedRoleFilter || undefined, // Send undefined if roleFilter is empty string
            };
            const { rows: newRows, rowCount: newRowCount } = await userService.getUsers(params);
            setRows(newRows);
            setRowCount(newRowCount);
        } catch (err) {
            setError('Failed to fetch users.');
        } finally {
            setLoading(false);
        }
    }, [paginationModel, queryOptions.sortModel, debouncedNameFilter, debouncedEmailFilter, debouncedAddressFilter, debouncedRoleFilter]); // Add new dependencies

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const columns: GridColDef[] = [
        { field: 'name', headerName: 'Name', flex: 1 },
        { field: 'email', headerName: 'Email', flex: 1 },
        { field: 'address', headerName: 'Address', flex: 1.5 },
        { field: 'role', headerName: 'Role', flex: 0.5 },
    ];

    return (
        <div style={{ height: 400, width: '100%' }}>
             <Typography variant="h4" gutterBottom>User Management</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <Box sx={{ mb: 2, display: 'flex', gap: 2 }}>
                <TextField label="Filter by Name" value={nameFilter} onChange={(e) => setNameFilter(e.target.value)} />
                <TextField label="Filter by Email" value={emailFilter} onChange={(e) => setEmailFilter(e.target.value)} />
                <TextField label="Filter by Address" value={addressFilter} onChange={(e) => setAddressFilter(e.target.value)} /> {/* New Address Filter */}
                <FormControl sx={{ minWidth: 120 }}> {/* New Role Filter */}
                    <InputLabel id="role-filter-label">Role</InputLabel>
                    <Select
                        labelId="role-filter-label"
                        value={roleFilter}
                        label="Role"
                        onChange={(e) => setRoleFilter(e.target.value as UserRole | '')}
                    >
                        <MenuItem value=""><em>None</em></MenuItem>
                        <MenuItem value={UserRole.NORMAL_USER}>Normal User</MenuItem>
                        <MenuItem value={UserRole.STORE_OWNER}>Store Owner</MenuItem>
                        <MenuItem value={UserRole.SYSTEM_ADMIN}>System Admin</MenuItem>
                    </Select>
                </FormControl>
                 <Button variant="contained" onClick={() => setModalOpen(true)}>Add User</Button>
            </Box>
            <DataGrid
                rows={rows}
                columns={columns}
                rowCount={rowCount}
                loading={loading}
                pageSizeOptions={[5, 10, 20]}
                paginationModel={paginationModel}
                paginationMode="server"
                onPaginationModelChange={setPaginationModel}
                sortingMode="server"
                onSortModelChange={(sortModel) => setQueryOptions({ ...queryOptions, sortModel })}
            />
            <AddUserModal open={modalOpen} onClose={() => setModalOpen(false)} onUserAdded={fetchData} />
        </div>
    );
};

export default AdminUsersPage;
