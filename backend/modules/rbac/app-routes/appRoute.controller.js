const appRouteService = require("./appRoute.service");

/**
 * Create system route
 */
exports.createRoute = async (req, res) => {
    try {
        const route = await appRouteService.createRoute(req.body);
        res.status(201).json({
            success: true,
            data: route,
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Route code already exists",
            });
        }
        res.status(500).json({
            success: false,
            message: "Failed to create route",
        });
    }
};

/**
 * Get all routes
 */
exports.getRoutes = async (req, res) => {
    try {
        const routes = await appRouteService.getAllRoutes();
        res.json({
            success: true,
            data: routes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch routes",
        });
    }
};

/**
 * Get route by ID
 */
exports.getRouteById = async (req, res) => {
    try {
        const route = await appRouteService.getRouteById(req.params.id);
        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }
        res.json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch route",
        });
    }
};

/**
 * Update route
 */
exports.updateRoute = async (req, res) => {
    try {
        const route = await appRouteService.updateRoute(req.params.id, req.body);
        res.json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update route",
        });
    }
};

/**
 * Deactivate route
 */
exports.deactivateRoute = async (req, res) => {
    try {
        const route = await appRouteService.deactivateRoute(req.params.id);
        res.json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to deactivate route",
        });
    }
};
