//const mongoose = require("mongoose");
import mongoose from "mongoose";


const appRouteSchema = new mongoose.Schema(
    {
        routeCode: {
            type: String,
            required: true,
            unique: true,
            uppercase: true, // USER_LIST, ROLE_CREATE
            trim: true,
        },
        routePath: {
            type: String,
            required: true, // /api/users
        },
        method: {
            type: String,
            enum: ["GET", "POST", "PUT", "DELETE"],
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
    { timestamps: true }
);

//module.exports = mongoose.model("AppRoute", appRouteSchema);
const AppRoute = mongoose.model("AppRoute", appRouteSchema);
export default AppRoute;