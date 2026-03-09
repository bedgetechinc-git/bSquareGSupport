const express = require("express");
const router = express.Router();

const appRouteController = require("./appRoute.controller");

/**
 * RBAC – System Route Management
 * (Auth & permission middleware will be added later)
 */

// Create system route
router.post("/", appRouteController.createRoute);

// Get all system routes
router.get("/", appRouteController.getRoutes);

// Get route by ID
router.get("/:id", appRouteController.getRouteById);

// Update route
router.put("/:id", appRouteController.updateRoute);

// Deactivate route (soft delete)
router.delete("/:id", appRouteController.deactivateRoute);

module.exports = router;
