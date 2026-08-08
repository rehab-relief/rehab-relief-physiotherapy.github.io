import Appointment from "../models/appointment.model.js";
import Feedback from "../models/feedback.model.js";
import Otp from "../models/otp.model.js";

import { 
  sendClinicEmail, 
  sendFeedbackEmail, 
  sendFeedbackAutoReply 
} from "../utils/sendClinicEmail.js";

/**
 * @desc    Create new appointment
 * @route   POST /api/appointments
 * @access  Public
 */
export const createAppointment = async (req, res, next) => {
  try {
    const { 
        name,
        phone,
        email, 
        address,
        symptoms,
        date,
        time, 
    } = req.body;

    if (!name || !phone || !email || !address || !symptoms || !date || !time) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const verified = await Otp.findOne({ email });

    if (!verified) {
      return res.status(400).json({
        success: false,
        message: "Email not verified. Please verify OTP first."
      });
    }

    const appointmentDateTime = new Date(`${date}T${time}`);

    const appointment = await Appointment.create({
      name,
      phone,
      email,
      address,
      symptoms,
      appointmentDate: appointmentDateTime,
    });

    await sendClinicEmail({
      name,
      phone,
      email,
      address,
      preferredDate: `${date} ${time}`,
      serviceType: "Home Visit",
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully ✅",
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

export const submitFeedback = async (req, res) => {
  try {
    const { email } = req.body;

    const verified = await Otp.findOne({
      email,
      verified: true,
    });

    if (!verified) {
      return res.status(400).json({
        success: false,
        message: "Email not verified. Please verify OTP first.",
      });
    }

    const feedback = await Feedback.create(req.body);

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully ✅",
    });

    // send clinic notification email
    sendFeedbackEmail(feedback).catch(() => {});

    // send auto reply
    if (feedback.email) {
      sendFeedbackAutoReply(feedback).catch(() => {});
    }

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};