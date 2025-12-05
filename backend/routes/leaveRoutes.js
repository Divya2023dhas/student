import express from "express";
import { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus } from "../controllers/leaveController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/apply", protect, applyLeave);
router.get("/me", protect, getMyLeaves);
router.get("/all", protect, authorize("trainer"), getAllLeaves);
router.put("/status/:id", protect, authorize("trainer"), updateLeaveStatus);

export default router;
