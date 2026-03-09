import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    role: String,
    fullName: String,
    email: { type: String, unique: true },
    passwordHash: String,

    mobile: String,
    whatsapp: String,

    isActive: { type: Boolean, default: true },
    activeSessionId: { type: String, default: null },
    lastLoginAt: Date
}, { timestamps: true });

export default mongoose.model("User", userSchema);
