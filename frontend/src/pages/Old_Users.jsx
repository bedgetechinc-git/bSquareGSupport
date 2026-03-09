import AppLayout from "../components/AppLayout";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    TextField,
    MenuItem,
    Stack,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import { fetchUsers } from "../api/users.api";

export default function Users() {
    const [filters, setFilters] = useState({
        name: "",
        email: "",
        mobile: "",
        isActive: "",
    });

    const [rows, setRows] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(0); // DataGrid is 0-based
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(false);
    const [selectedRows, setSelectedRows] = useState([]);

    useEffect(() => {
        loadUsers();
    }, [page, pageSize, filters]);

    const loadUsers = async () => {
        setLoading(true);
        try {
            const res = await fetchUsers({
                page: page + 1,
                limit: pageSize,
                ...filters,
            });

            setRows(
                res.data.data.map((u) => ({
                    id: u._id,
                    ...u,
                }))
            );
            setTotal(res.data.pagination.total);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { field: "fullName", headerName: "Full Name", flex: 1 },
        { field: "email", headerName: "Email", flex: 1 },
        { field: "mobile", headerName: "Mobile", flex: 1 },
        { field: "whatsapp", headerName: "WhatsApp", flex: 1 },
        {
            field: "isActive",
            headerName: "Status",
            flex: 0.7,
            renderCell: (params) => (
                <Typography
                    sx={{
                        color: params.value ? "green" : "red",
                        fontWeight: 600,
                    }}
                >
                    {params.value ? "Active" : "Inactive"}
                </Typography>
            ),
        },
        { field: "lastLoginAt", headerName: "Last Login", flex: 1 },
    ];

    return (
        <AppLayout>
            <Card>
                <CardContent>
                    <Stack direction="row" justifyContent="space-between" mb={2}>
                        <Typography variant="h6">Users</Typography>
                        <Button variant="contained" startIcon={<AddIcon />}>
                            Add User
                        </Button>
                    </Stack>

                    {/* Selected rows info */}
                    {selectedRows.length > 0 && (
                        <Typography mb={1}>
                            {selectedRows.length} row(s) selected
                        </Typography>
                    )}

                    {/* Filters */}
                    <Stack direction="row" spacing={2} mb={2}>
                        <TextField
                            label="Name"
                            size="small"
                            value={filters.name}
                            onChange={(e) =>
                                setFilters({ ...filters, name: e.target.value })
                            }
                        />
                        <TextField
                            label="Email"
                            size="small"
                            value={filters.email}
                            onChange={(e) =>
                                setFilters({ ...filters, email: e.target.value })
                            }
                        />
                        <TextField
                            label="Mobile"
                            size="small"
                            value={filters.mobile}
                            onChange={(e) =>
                                setFilters({ ...filters, mobile: e.target.value })
                            }
                        />
                        <TextField
                            select
                            label="Status"
                            size="small"
                            value={filters.isActive}
                            onChange={(e) =>
                                setFilters({ ...filters, isActive: e.target.value })
                            }
                            sx={{ width: 140 }}
                        >
                            <MenuItem value="">All</MenuItem>
                            <MenuItem value="true">Active</MenuItem>
                            <MenuItem value="false">Inactive</MenuItem>
                        </TextField>
                    </Stack>

                    <Box sx={{ height: 520 }}>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            rowCount={total}
                            loading={loading}
                            page={page}
                            pageSize={pageSize}
                            paginationMode="server"
                            onPageChange={(newPage) => setPage(newPage)}
                            onPageSizeChange={(newSize) => setPageSize(newSize)}
                            checkboxSelection
                            onRowSelectionModelChange={(ids) => setSelectedRows(ids)}
                        />
                    </Box>
                </CardContent>
            </Card>
        </AppLayout>
    );
}
