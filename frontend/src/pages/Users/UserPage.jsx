import AppLayout from "../../components/AppLayout";
import UsersFilters from "./UsersFilters";
import UsersTable from "./UsersTable";
import AddUserModal from "../../components/Users/AddUserModal";
import { Button, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";
import useUsers from "../../hooks/useUsers";

export default function UsersPage() {
    const {
        rows,
        loading,
        filters,
        setFilters,
        selected,
        setSelected,
        reload,
    } = useUsers();

    console.log('data is ' + useUsers());
    const [openAdd, setOpenAdd] = useState(false);

    return (
        <AppLayout>
            <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h5">Users</Typography>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setOpenAdd(true)}
                    >
                        Add User
                    </Button>
                </Stack>

                <UsersFilters filters={filters} setFilters={setFilters} />

                <UsersTable
                    rows={rows}
                    loading={loading}
                    selected={selected}
                    setSelected={setSelected}
                />

                <AddUserModal
                    open={openAdd}
                    onClose={() => setOpenAdd(false)}
                    onSuccess={reload}
                />
            </Stack>
        </AppLayout>
    );
}
