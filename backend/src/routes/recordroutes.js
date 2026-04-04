import express from "express";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} from "../controllers/recordController.js";
import { authenticateUser } from "../middlewares/authmiddleware.js";
import { authorizeRoles } from "../middlewares/rolemiddleware.js";
import { validate } from "../middlewares/validatemiddleware.js";
import {
  createRecordSchema,
  updateRecordSchema,
} from "../validators/recordValidator.js";
import { recordQuerySchema } from "../validators/queryValidator.js";

const router = express.Router();

router.post(
  "/",
  authenticateUser,
  authorizeRoles("admin"),
  validate(createRecordSchema),
  createRecord,
);
router.get(
  "/",
  authenticateUser,
  authorizeRoles("analyst", "admin"),
  validate(recordQuerySchema),
  getRecords,
);
router.put(
  "/:id",
  authenticateUser,
  authorizeRoles("admin"),
  validate(updateRecordSchema),
  updateRecord,
);
router.delete("/id", authenticateUser, authorizeRoles("admin"), deleteRecord);

export default router;
