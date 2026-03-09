// import { NavLink } from "react-router-dom";
// import menuConfig from "../config/menu.config";
// import { useAuth } from "../context/AuthContext";

// export default function SideMenu() {
//     const { user } = useAuth(); // user.role = "MASTER_ADMIN"

//     // TEMP: Master Admin sees everything
//     const allowedMenu = user?.role === "MASTER_ADMIN"
//         ? menuConfig
//         : [];

//     return (
//         <div style={styles.sidebar}>
//             <h3 style={styles.logo}>bSquareG CRM</h3>

//             {allowedMenu.map((item) => (
//                 <NavLink
//                     key={item.path}
//                     to={item.path}
//                     style={styles.link}
//                     activeclassname="active"
//                 >
//                     {item.label}
//                 </NavLink>
//             ))}
//         </div>
//     );
// }

// const styles = {
//     sidebar: {
//         width: "220px",
//         minHeight: "100vh",
//         background: "#1e293b",
//         color: "#fff",
//         padding: "20px",
//     },
//     logo: {
//         marginBottom: "20px",
//     },
//     link: {
//         display: "block",
//         padding: "10px",
//         color: "#cbd5f5",
//         textDecoration: "none",
//     },
// };


// import { NavLink } from "react-router-dom";
// import menuConfig from "../config/menu.config";
// import { useAuth } from "../context/AuthContext";

// export default function SideMenu() {
//     const { permissions } = useAuth();

//     // Filter menu based on permissions
//     const allowedMenu = menuConfig.filter(item =>
//         permissions?.includes(item.permission)
//     );

//     return (
//         <div style={styles.sidebar}>
//             <h3 style={styles.logo}>bSquareG CRM</h3>

//             {allowedMenu.map((item) => (
//                 <NavLink
//                     key={item.path}
//                     to={item.path}
//                     style={styles.link}
//                 >
//                     {item.label}
//                 </NavLink>
//             ))}
//         </div>
//     );
// }


import { NavLink } from "react-router-dom";
import menuConfig from "../config/menu.config";
import { useAuth } from "../context/AuthContext";

export default function SideMenu() {
    const { permissions } = useAuth();
    console.log("Permissions:", permissions);

    // Filter menu based on RBAC permissions
    const allowedMenu = menuConfig.filter(item =>
        permissions?.includes(item.permission)
    );

    return (
        <div style={styles.sidebar}>
            <h3 style={styles.logo}>bSquareG CRM</h3>

            {allowedMenu.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    style={({ isActive }) => ({
                        ...styles.link,
                        backgroundColor: isActive ? "#334155" : "transparent",
                    })}
                >
                    {item.label}
                </NavLink>
            ))}
        </div>
    );
}

/* ✅ STYLES DEFINED HERE */
const styles = {
    sidebar: {
        width: "220px",
        minHeight: "100vh",
        background: "#1e293b",
        color: "#fff",
        padding: "20px",
    },
    logo: {
        marginBottom: "20px",
        fontSize: "18px",
        fontWeight: "bold",
    },
    link: {
        display: "block",
        padding: "10px",
        color: "#cbd5f5",
        textDecoration: "none",
        borderRadius: "6px",
        marginBottom: "6px",
    },
};
