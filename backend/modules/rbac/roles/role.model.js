const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
    {
        roleCode: {
            type: String,
            required: true,
            unique: true,
            uppercase: true, // ADMIN, USER, MANAGER
            trim: true,
        },
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Role", roleSchema);
