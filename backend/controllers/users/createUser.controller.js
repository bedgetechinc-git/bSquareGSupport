import User from "../models/user.js";

/**
 * POST /api/users
 * Add new user
 */
export const createUser = async (req, res) => {
    try {
        const {
            fullName,
            email,
            mobile,
            whatsapp,
            role,
            password,
            isActive = true,
        } = req.body;

        if (!fullName || !email || !mobile || !password || !role) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ message: "Email already exists" });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const user = await User.create({
            fullName,
            email,
            mobile,
            whatsapp: whatsapp || mobile,
            role,
            passwordHash,
            isActive,
        });

        res.status(201).json({
            success: true,
            data: user,
        });
    } catch (err) {
        res.status(500).json({ message: "Failed to create user" });
    }
};