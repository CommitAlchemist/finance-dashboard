import express from "express";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} from "../controllers/recordController.js";
import { authenticateUser } from "../middlewares/authmiddleware.js";
import { authorizeRoles } from "../middlewares/rolemiddleware.js";

const router = express.Router();

router.post("/", authenticateUser, authorizeRoles("admin"), createRecord);
router.get(
  "/",
  authenticateUser,
  authorizeRoles("analyst", "admin"),
  getRecords,
);
router.put("/:id", authenticateUser, authorizeRoles("admin"), updateRecord);
router.delete("/id", authenticateUser, authorizeRoles("admin"), deleteRecord);

export default router;
