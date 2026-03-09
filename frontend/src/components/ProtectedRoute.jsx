import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
    const { isAuthenticated, authReady } = useAuth();

    // ⏳ Wait until auth is restored from localStorage
    if (!authReady) {
        return null; // or loader/spinner
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
