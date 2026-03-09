// import { Box, Typography, Button, Paper } from "@mui/material";
// import { useAuth } from "../context/AuthContext";

// export default function Dashboard() {
//     const { logout } = useAuth();

//     return (
//         <Box sx={{ p: 4 }}>
//             <Paper sx={{ p: 3 }}>
//                 <Typography variant="h4" gutterBottom>
//                     Master Admin Dashboard
//                 </Typography>

//                 <Typography variant="body1" mb={3}>
//                     Welcome to Support CRM. You are logged in as Master Admin.
//                 </Typography>

//                 <Button
//                     variant="contained"
//                     color="error"
//                     onClick={logout}
//                 >
//                     Logout
//                 </Button>
//             </Paper>
//         </Box>
//     );
// }


import AppLayout from "../components/AppLayout";
import { Button, Typography, Paper } from "@mui/material";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const { logout, user } = useAuth();

    return (
        <AppLayout>
            <Paper sx={{ p: 4 }}>
                <Typography variant="h4" mb={2}>
                    Master Admin Dashboard
                </Typography>

                <Typography variant="body1" mb={3}>
                    Welcome to Support CRM. You are logged in as {user?.fullName}.
                </Typography>

                <Button
                    variant="contained"
                    color="error"
                    onClick={logout}
                >
                    Logout
                </Button>
            </Paper>
        </AppLayout>
    );
}
