import express from "express";
import { register, login, logout, refresh, getMe } from "./auth.controller";
import { validateRequest } from "../../common/middlewares/validateRequest";
import { registerSchema, loginSchema } from "./auth.validator";
import { auth } from "../../common/middlewares/auth";

const router = express.Router();

router.post("/register", validateRequest(registerSchema), register);
router.post("/login", validateRequest(loginSchema), login);
router.post("/logout", logout);
router.post("/refresh", refresh);
router.get("/me", auth, getMe);

export default router;
