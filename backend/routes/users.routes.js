import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import rbac from "../modules/rbac/middlewares/rbac.middleware.js";
import { getUsers, createUser } from "../controllers/users.controller.js";

const router = express.Router();

// List users
router.get("/", authMiddleware, rbac, getUsers);

// Add user
router.post("/", authMiddleware, rbac, createUser);

export default router;
