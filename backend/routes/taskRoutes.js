import express from "express";
import { createTask, getTasksForStudent } from "../controllers/taskController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/create", protect, authorize("trainer"), createTask);
router.get("/student/:id", protect, getTasksForStudent);

export default router;
