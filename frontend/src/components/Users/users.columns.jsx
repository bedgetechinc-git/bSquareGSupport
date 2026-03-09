import { Typography } from "@mui/material";

export default [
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
