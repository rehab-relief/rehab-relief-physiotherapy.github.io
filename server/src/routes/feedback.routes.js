import express from "express";
import { submitFeedback } from "../controllers/appointment.controller.js";

const router = express.Router();

/**
 * @route   POST /api/feedback
 * @desc    Submit patient feedback
 * @access  Public
 */
router.post("/", submitFeedback);

export default router;
