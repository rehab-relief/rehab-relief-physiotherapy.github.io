import express from "express";
import { createAppointment } from "../controllers/appointment.controller.js";

const router = express.Router();

/**
 * @route   POST /api/appointments
 * @desc    Create new appointment
 * @access  Public
 */
router.post("/", createAppointment);

export default router;
