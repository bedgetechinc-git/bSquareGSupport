// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { v4 as uuid } from "uuid";
// import User from "../models/User.js";
// //#hidemenu002
// import Permission from "../modules/rbac/permissions/permission.model.js";
// import AppRoute from "../modules/rbac/app-routes/appRoute.model.js";


// export const login = async (req, res) => {
//     try {
//         //#hidemenu002
//         const permissions = await Permission.find({
//             roleCode: user.role,
//             isAllowed: true,
//         });
//         // Convert to permission codes
//         const permissionCodes = permissions.map(p => p.routeCode);

//         // Send permissions in response
//         res.json({
//             success: true,
//             token,
//             user: {
//                 id: user._id,
//                 fullName: user.fullName,
//                 email: user.email,
//                 role: user.role,
//             },
//             permissions: permissionCodes,
//         });
//         //#end-hidemenu002
//         const { email, password } = req.body;

//         const user = await User.findOne({ email, isActive: true });
//         if (!user) return res.status(401).json({ message: "Invalid credentials" });

//         const match = await bcrypt.compare(password, user.passwordHash);
//         if (!match) return res.status(401).json({ message: "Invalid credentials" });

//         let sessionId = user.activeSessionId;

//         // Already logged in → reuse session
//         if (sessionId) {
//             user.lastLoginAt = new Date();
//             await user.save();

//             const token = jwt.sign(
//                 { userId: user._id, sessionId },
//                 process.env.JWT_SECRET,
//                 { expiresIn: "8h" }
//             );

//             return res.json({ token, alreadyLoggedIn: true });
//         }

//         // New login
//         sessionId = uuid();
//         user.activeSessionId = sessionId;
//         user.lastLoginAt = new Date();
//         await user.save();

//         const token = jwt.sign(
//             { userId: user._id, sessionId },
//             process.env.JWT_SECRET,
//             { expiresIn: "8h" }
//         );

//         res.json({ token, alreadyLoggedIn: false });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error" });
//     }
// };

// export const logout = async (req, res) => {
//     const { userId, sessionId } = req.user;

//     const user = await User.findById(userId);
//     if (user && user.activeSessionId === sessionId) {
//         user.activeSessionId = null;
//         await user.save();
//     }

//     res.json({ message: "Logged out successfully" });
// };

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import User from "../models/User.js";
import Permission from "../modules/rbac/permissions/permission.model.js";

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1️⃣ Find active user
        const user = await User.findOne({ email, isActive: true });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 2️⃣ Verify password
        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 3️⃣ Session handling
        let sessionId = user.activeSessionId;

        if (!sessionId) {
            sessionId = uuid();
            user.activeSessionId = sessionId;
        }

        user.lastLoginAt = new Date();
        await user.save();

        // 4️⃣ Create JWT (IMPORTANT: include role)
        const token = jwt.sign(
            {
                userId: user._id,
                sessionId,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "8h" }
        );

        // 5️⃣ Fetch permissions for menu + frontend RBAC
        const permissions = await Permission.find({
            roleCode: user.role,
            isAllowed: true,
        });

        const permissionCodes = permissions.map(p => p.routeCode);

        // 6️⃣ Send response ONCE
        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
            },
            permissions: permissionCodes,
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

export const logout = async (req, res) => {
    const { userId, sessionId } = req.user;

    const user = await User.findById(userId);
    if (user && user.activeSessionId === sessionId) {
        user.activeSessionId = null;
        await user.save();
    }

    res.json({ message: "Logged out successfully" });
};
