import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

// eslint-disable-next-line react/prop-types
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [permissions, setPermissions] = useState([]);

    // 🔑 THIS WAS MISSING OR BROKEN
    const [authReady, setAuthReady] = useState(false);

    // Restore auth from localStorage
    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");
        const storedPermissions = localStorage.getItem("permissions");

        if (storedToken) {
            setToken(storedToken);
        }

        if (storedUser && storedUser !== "undefined") {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem("user");
            }
        }

        if (storedPermissions && storedPermissions !== "undefined") {
            try {
                setPermissions(JSON.parse(storedPermissions));
            } catch {
                localStorage.removeItem("permissions");
            }
        }

        // 🔑 VERY IMPORTANT
        setAuthReady(true);
    }, []);

    const login = ({ token, user, permissions }) => {
        setToken(token);
        setUser(user);
        setPermissions(permissions);

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("permissions", JSON.stringify(permissions));
    };

    const logout = () => {
        localStorage.clear();
        setToken(null);
        setUser(null);
        setPermissions([]);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                permissions,
                login,
                logout,
                isAuthenticated: !!token,
                authReady, // ✅ NOW DEFINED
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return ctx;
};
