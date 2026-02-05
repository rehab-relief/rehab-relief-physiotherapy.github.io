import Appointment from "../models/appointment.model.js";
import Feedback from "../models/feedback.model.js";

import { sendClinicEmail, sendFeedbackEmail, sendFeedbackAutoReply } from "../utils/sendClinicEmail.js";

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


    if (!name || !phone || !address || !symptoms || !date || !time) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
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

    // send email to clinic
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
    next(error); // goes to global error handler
  }
};

export const submitFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create(req.body);
    
        res.status(201).json({
          success: true,
          message: "Feedback submitted successfully ✅",
        });

    // Send email to clinic
    sendFeedbackEmail(feedback).catch(err => 
      console.error("Clinic email error:", err)      
    );

    // Auto-reply to user
    if (feedback.email) {
      sendFeedbackAutoReply(feedback).catch(err => 
        console.error("Auto-reply email error:", err)
      );
    }
    
  } catch (error) {
    console.error("Feedback Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

