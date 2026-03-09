import {
    Button,
    TextField,
    Paper,
    Typography,
    Box,
    Alert
} from "@mui/material";
import { useState, useEffect } from "react";
import { loginApi } from "../api/auth.api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const { login, token } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Auto redirect if already logged in
    useEffect(() => {
        if (token) {
            console.log('navigate("/dashboard", { replace: true });');

        }
    }, [token, navigate]);

    // const handleLogin = async () => {
    //     setError("");
    //     setLoading(true);

    //     try {
    //         const res = await loginApi({ email, password });
    //         console.log(res);
    //         if (!res?.data?.token) {
    //             throw new Error("Token missing from server");
    //         }

    //         // localStorage.setItem("token", res.data.token);
    //         // login(res.data.token);
    //         // navigate("/dashboard", { replace: true });

    //     } catch (err) {
    //         console.error(err);
    //         setError(err.response?.data?.message || err.message || "Login failed");
    //     } finally {
    //         setLoading(false);
    //     }
    // };


    const handleLogin = async () => {
        setError("");
        setLoading(true);

        try {
            const res = await loginApi({ email, password });

            const { token, user, permissions } = res.data;

            if (!token || !user || !permissions) {
                throw new Error("Invalid login response");
            }

            // ✅ Use AuthContext correctly
            login({
                token,
                user,
                permissions,
            });

            // ✅ Redirect after context is updated
            navigate("/dashboard", { replace: true });

        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, #0B5ED7, #198754)"
            }}
        >
            <Paper sx={{ p: 4, width: 380 }}>
                <Typography variant="h5" mb={1}>Support CRM</Typography>
                <Typography variant="body2" mb={3} color="text.secondary">
                    Login to your account
                </Typography>

                {error && <Alert severity="error">{error}</Alert>}

                <TextField
                    fullWidth
                    label="Email"
                    margin="normal"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{ mt: 2 }}
                    onClick={handleLogin}
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </Button>
            </Paper>
        </Box>
    );
}
