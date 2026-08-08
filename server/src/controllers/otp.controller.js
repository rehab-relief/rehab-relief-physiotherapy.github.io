import dotenv from "dotenv";
dotenv.config();

import Otp from "../models/otp.model.js";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.CLINIC_EMAIL,
    pass: process.env.CLINIC_EMAIL_PASSWORD,
  },
});

export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const existingOtp = await Otp.findOne({ email });

    if (existingOtp && Date.now() - existingOtp.createdAt < 60000) {
      return res.status(429).json({
        message: "Please wait before requesting another OTP",
      });
    }

    await Otp.deleteMany({ email });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await Otp.create({
      email,
      otp,
      verified: false,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    await transporter.sendMail({
      from: process.env.CLINIC_EMAIL,
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is ${otp}. Valid for 5 minutes.`,
    });

    res.json({ message: "OTP sent successfully" });

  } catch (error) {
    res.status(500).json({
      message: "OTP send failed",
      error: error.message,
    });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await Otp.findOne({ email, otp });

    if (!record || record.expiresAt < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    record.verified = true;
    await record.save();

    res.json({ message: "Email verified successfully", verified: true });

  } catch (error) {
    res.status(500).json({ message: "Verification failed" });
  }
};
