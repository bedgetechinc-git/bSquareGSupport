import { Stack, TextField, MenuItem } from "@mui/material";

// eslint-disable-next-line react/prop-types
export default function UsersFilters({ filters, setFilters }) {
    return (
        <Stack direction="row" spacing={2}>
            <TextField
                label="Name"
                size="small"
                // eslint-disable-next-line react/prop-types
                value={filters.name}
                onChange={(e) =>
                    setFilters({ ...filters, name: e.target.value })
                }
            />

            <TextField
                label="Email"
                size="small"
                // eslint-disable-next-line react/prop-types
                value={filters.email}
                onChange={(e) =>
                    setFilters({ ...filters, email: e.target.value })
                }
            />

            <TextField
                label="Mobile"
                size="small"
                // eslint-disable-next-line react/prop-types
                value={filters.mobile}
                onChange={(e) =>
                    setFilters({ ...filters, mobile: e.target.value })
                }
            />

            <TextField
                select
                label="Status"
                size="small"
                // eslint-disable-next-line react/prop-types
                value={filters.isActive}
                sx={{ width: 140 }}
                onChange={(e) =>
                    setFilters({ ...filters, isActive: e.target.value })
                }
            >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="true">Active</MenuItem>
                <MenuItem value="false">Inactive</MenuItem>
            </TextField>
        </Stack>
    );
}
