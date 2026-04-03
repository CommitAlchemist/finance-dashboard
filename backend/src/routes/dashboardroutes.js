import express from "express";
import {
  amountSummary,
  categorySummary,
  recentActivity,
  monthlyTrends,
} from "../controllers/dashboardcontroller.js";
import { authenticateUser } from "../middlewares/authmiddleware.js";
const router = express.Router();

router.get("/summary", authenticateUser, amountSummary);
router.get("/categories", authenticateUser, categorySummary);
router.get("/recent", authenticateUser, recentActivity);
router.get("/monthly", authenticateUser, monthlyTrends);

export default router;
