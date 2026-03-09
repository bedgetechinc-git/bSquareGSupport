const permissionService = require("./permission.service");

/**
 * Grant permission to a role
 * body: { role, route }
 */
exports.grantPermission = async (req, res) => {
    try {
        const permission = await permissionService.grantPermission(req.body);
        res.status(201).json({
            success: true,
            data: permission,
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Permission already exists for this role and route",
            });
        }
        res.status(500).json({
            success: false,
            message: "Failed to grant permission",
        });
    }
};

/**
 * Get permissions by role
 */
exports.getPermissionsByRole = async (req, res) => {
    try {
        const permissions = await permissionService.getPermissionsByRole(
            req.params.roleId
        );
        res.json({
            success: true,
            data: permissions,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch permissions",
        });
    }
};

/**
 * Revoke permission
 */
exports.revokePermission = async (req, res) => {
    try {
        const permission = await permissionService.revokePermission(req.params.id);
        res.json({
            success: true,
            data: permission,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to revoke permission",
        });
    }
};
