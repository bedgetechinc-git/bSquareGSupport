const express = require("express");
const router = express.Router();

const permissionController = require("./permission.controller");

/**
 * RBAC – Permission Management
 * (Auth & RBAC middleware will be added later)
 */

// Grant permission to role
router.post("/", permissionController.grantPermission);

// Get permissions by role
router.get("/role/:roleId", permissionController.getPermissionsByRole);

// Revoke permission
router.delete("/:id", permissionController.revokePermission);

module.exports = router;
