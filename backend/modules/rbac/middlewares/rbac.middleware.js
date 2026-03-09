// const AppRoute = require("../app-routes/appRoute.model");
// const Permission = require("../permissions/permission.model");
import AppRoute from "../app-routes/appRoute.model.js";
import Permission from "../permissions/permission.model.js";

const rbacMiddleware = async (req, res, next) => {
    try {
        const userRoleCode = req.user?.role; // "MASTER_ADMIN"
        console.log("User " + userRoleCode);
        if (!userRoleCode) {
            return res.status(403).json({ message: "User role missing" });
        }

        const appRoute = await AppRoute.findOne({
            routePath: req.baseUrl,
            method: req.method,
            isActive: true,
        });

        if (!appRoute) {
            return res.status(403).json({ message: "Route not registered" });
        }

        const permission = await Permission.findOne({
            roleCode: userRoleCode,
            routeCode: appRoute.routeCode,
            isAllowed: true,
        });

        if (!permission) {
            return res.status(403).json({ message: "Access denied" });
        }

        next();
    } catch (err) {
        res.status(500).json({ message: "RBAC check failed" });
    }
};

export default rbacMiddleware;
