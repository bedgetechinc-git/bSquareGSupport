const express = require("express");
const router = express.Router();

const roleController = require("./role.controller");

/**
 * RBAC – Role Management Routes
 * (Auth & permission middleware will be added later)
 */

// Create role
router.post("/", roleController.createRole);

// Get all roles
router.get("/", roleController.getRoles);

// Get role by id
router.get("/:id", roleController.getRoleById);

// Update role
router.put("/:id", roleController.updateRole);

// Deactivate role (soft delete)
router.delete("/:id", roleController.deactivateRole);

module.exports = router;
