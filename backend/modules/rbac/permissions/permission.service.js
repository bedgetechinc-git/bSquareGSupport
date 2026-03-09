const Permission = require("./permission.model");

/**
 * Grant permission to role for a route
 */
const grantPermission = async ({ role, route }) => {
    return await Permission.create({
        role,
        route,
        isAllowed: true,
    });
};

/**
 * Get permissions by role
 */
const getPermissionsByRole = async (roleId) => {
    return await Permission.find({
        role: roleId,
        isAllowed: true,
    }).populate("route");
};

/**
 * Revoke permission (soft revoke)
 */
const revokePermission = async (id) => {
    return await Permission.findByIdAndUpdate(
        id,
        { isAllowed: false },
        { new: true }
    );
};

/**
 * Check permission (used later by middleware)
 */
const checkPermission = async ({ roleId, routeId }) => {
    return await Permission.findOne({
        role: roleId,
        route: routeId,
        isAllowed: true,
    });
};

module.exports = {
    grantPermission,
    getPermissionsByRole,
    revokePermission,
    checkPermission,
};
