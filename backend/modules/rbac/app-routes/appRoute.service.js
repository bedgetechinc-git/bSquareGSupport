const AppRoute = require("./appRoute.model");

/**
 * Create or register a system route
 */
const createRoute = async (payload) => {
    return await AppRoute.create(payload);
};

/**
 * Get all active routes
 */
const getAllRoutes = async () => {
    return await AppRoute.find({ isActive: true }).sort({ createdAt: -1 });
};

/**
 * Get route by ID
 */
const getRouteById = async (id) => {
    return await AppRoute.findById(id);
};

/**
 * Update route
 */
const updateRoute = async (id, payload) => {
    return await AppRoute.findByIdAndUpdate(id, payload, { new: true });
};

/**
 * Soft delete route
 */
const deactivateRoute = async (id) => {
    return await AppRoute.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
    );
};

module.exports = {
    createRoute,
    getAllRoutes,
    getRouteById,
    updateRoute,
    deactivateRoute,
};
