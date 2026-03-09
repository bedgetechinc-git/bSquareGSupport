import SideMenu from "./SideMenu";
import { Box, Button, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
    const { user, logout } = useAuth();

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <SideMenu />

            <Box sx={{ flex: 1, background: "#f8fafc" }}>
                {/* Top Header */}
                <Box
                    sx={{
                        height: 60,
                        px: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        background: "#ffffff",
                        borderBottom: "1px solid #e5e7eb",
                    }}
                >
                    <Typography variant="h6">Dashboard</Typography>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Typography variant="body1">{user?.fullName}</Typography>
                        <Button variant="contained" color="error" size="small" onClick={logout}>
                            Logout
                        </Button>
                    </Box>
                </Box>

                {/* 🔴 THIS IS REQUIRED */}
                <Box sx={{ p: 3 }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}
