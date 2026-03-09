const roleService = require("./role.service");

/**
 * Create role
 */
exports.createRole = async (req, res) => {
    try {
        const role = await roleService.createRole(req.body);
        res.status(201).json({
            success: true,
            data: role,
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Role code already exists",
            });
        }
        res.status(500).json({
            success: false,
            message: "Failed to create role",
        });
    }
};

/**
 * Get all roles
 */
exports.getRoles = async (req, res) => {
    try {
        const roles = await roleService.getAllRoles();
        res.json({
            success: true,
            data: roles,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch roles",
        });
    }
};

/**
 * Get role by ID
 */
exports.getRoleById = async (req, res) => {
    try {
        const role = await roleService.getRoleById(req.params.id);
        if (!role) {
            return res.status(404).json({
                success: false,
                message: "Role not found",
            });
        }
        res.json({
            success: true,
            data: role,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch role",
        });
    }
};

/**
 * Update role
 */
exports.updateRole = async (req, res) => {
    try {
        const role = await roleService.updateRole(req.params.id, req.body);
        res.json({
            success: true,
            data: role,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update role",
        });
    }
};

/**
 * Deactivate role
 */
exports.deactivateRole = async (req, res) => {
    try {
        const role = await roleService.deactivateRole(req.params.id);
        res.json({
            success: true,
            data: role,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to deactivate role",
        });
    }
};
