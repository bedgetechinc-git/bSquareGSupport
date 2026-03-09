import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import columns from "../../components/Users/users.columns";

import PropTypes from "prop-types";


export default function UsersTable({
    rows,
    loading,
    selected,
    setSelected,
}) {
    return (
        <Box sx={{ height: 520 }}>
            <Typography variant="body2" mb={1}>
                {selected.length} user(s) selected
            </Typography>

            <DataGrid
                rows={rows}
                columns={columns}
                checkboxSelection
                loading={loading}
                rowSelectionModel={selected}
                onRowSelectionModelChange={(newSelection) =>
                    setSelected(newSelection)
                }
                sx={{
                    border: "none",
                    "& .MuiDataGrid-columnHeaders": {
                        backgroundColor: "#f1f5f9",
                        fontWeight: 600,
                    },
                }}
            />
        </Box>
    );
}

UsersTable.propTypes = {
    rows: PropTypes.array.isRequired,
    loading: PropTypes.bool.isRequired,
    selected: PropTypes.array.isRequired,
    setSelected: PropTypes.func.isRequired,
};