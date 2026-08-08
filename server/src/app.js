import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import appointmentRoutes from "./routes/appointment.routes.js";
import feedbackRoutes from "./routes/feedback.routes.js";
import otpRoutes from "./routes/otp.routes.js"

import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});

app.use("/api/appointments", appointmentRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/otp", otpRoutes)


app.use(errorHandler);

export default app;
