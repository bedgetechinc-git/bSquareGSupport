const Role = require("./role.model");

/**
 * Create new role
 */
const createRole = async (payload) => {
    return await Role.create(payload);
};

/**
 * Get all active roles
 */
const getAllRoles = async () => {
    return await Role.find({ isActive: true }).sort({ createdAt: -1 });
};

/**
 * Get role by ID
 */
const getRoleById = async (id) => {
    return await Role.findById(id);
};

/**
 * Update role
 */
const updateRole = async (id, payload) => {
    return await Role.findByIdAndUpdate(id, payload, { new: true });
};

/**
 * Soft delete role
 */
const deactivateRole = async (id) => {
    return await Role.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
    );
};

module.exports = {
    createRole,
    getAllRoles,
    getRoleById,
    updateRole,
    deactivateRole,
};
