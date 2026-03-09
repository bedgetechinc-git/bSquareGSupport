import express from "express";
import { login, logout } from "../controllers/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import rbac from "../modules/rbac/middlewares/rbac.middleware.js";


const router = express.Router();

router.post("/login", login);
//router.post("/logout", authMiddleware, logout);
router.post("/logout", authMiddleware, rbac, logout);


export default router;
