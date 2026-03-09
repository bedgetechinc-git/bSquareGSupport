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