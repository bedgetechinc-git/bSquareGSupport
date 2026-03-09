//const mongoose = require("mongoose");
import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
    {
        roleCode: {
            type: String,
            required: true,
        },
        routeCode: {
            type: String,
            required: true,
        },
        isAllowed: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

permissionSchema.index(
    { roleCode: 1, routeCode: 1 },
    { unique: true }
);

//module.exports = mongoose.model("Permission", permissionSchema);
const Permission = mongoose.model("Permission", permissionSchema);
export default Permission;
