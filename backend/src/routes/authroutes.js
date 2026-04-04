import express from "express";
import {
  register,
  login,
  createAdmin,
  createUser,
} from "../controllers/authcontroller.js";
import { validate } from "../middlewares/validatemiddleware.js";
import { loginSchema, registerSchema } from "../validators/authValidator.js";
import { authorizeRoles } from "../middlewares/rolemiddleware.js";
import { authenticateUser } from "../middlewares/authmiddleware.js";
const router = express.Router();
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post(
  "/create-admin",
  authenticateUser,
  authorizeRoles("admin"),
  createAdmin,
);
router.post(
  "/create-user",
  authenticateUser,
  authorizeRoles("admin"),
  createUser,
);
export default router;
