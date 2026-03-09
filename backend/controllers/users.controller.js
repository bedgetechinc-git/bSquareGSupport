//#user001
import User from "../models/User.js";

/**
 * GET /api/users
 * List users with filters + pagination
 */
export const getUsers = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            name = "",
            email = "",
            mobile = "",
            isActive = "",
        } = req.query;

        const query = {};

        if (name) query.fullName = { $regex: name, $options: "i" };
        if (email) query.email = { $regex: email, $options: "i" };
        if (mobile) query.mobile = { $regex: mobile, $options: "i" };
        if (isActive !== "") query.isActive = isActive === "true";

        const skip = (Number(page) - 1) * Number(limit);

        const [users, total] = await Promise.all([
            User.find(query)
                .select("fullName email mobile whatsapp isActive lastLoginAt")
                .skip(skip)
                .limit(Number(limit))
                .sort({ createdAt: -1 }),
            User.countDocuments(query),
        ]);

        res.json({
            success: true,
            data: users,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error("Get users error:", error);
        res.status(500).json({ message: "Failed to fetch users" });
    }
};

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