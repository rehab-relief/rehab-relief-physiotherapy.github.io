import nodemailer from "nodemailer";

// email for home visit book appointment

export const sendClinicEmail = async (appointment) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.CLINIC_EMAIL,
      pass: process.env.CLINIC_EMAIL_PASSWORD,
    },
  });
  
     const mailOptions = {
       from: `"Home Visit App" <${process.env.CLINIC_EMAIL}>`,
       to: process.env.CLINIC_EMAIL, // clinic official email
       replyTo: appointment.email || "N/A",
       subject: "New Home Visit Appointment Request",
       text: `
   New Home Visit Request
   
   Name: ${appointment.name}
   Phone: ${appointment.phone}
   Email: ${appointment.email}
   Address: ${appointment.address}
   Preferred Date: ${appointment.preferredDate}
   Service: ${appointment.serviceType}
   
   Please contact the patient to confirm the appointment.
       `,
     };
   
     await transporter.sendMail(mailOptions);
   };


// email for feedbacks


export const sendFeedbackEmail = async (feedback) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.CLINIC_EMAIL,
      pass: process.env.CLINIC_EMAIL_PASSWORD,
    },
  });

  const mailOptions = {
    from: `"Clinic Feedback" <${process.env.CLINIC_EMAIL}>`,
    to: process.env.CLINIC_EMAIL,
    replyTo: feedback.email,
    subject: "New Website Feedback Received",
    text: `
    New Feedback Submitted
    
    Name: ${feedback.name}
    Email: ${feedback.email}
    Message: ${feedback.message}
    `,  
  };
  await transporter.sendMail(mailOptions);
}

// Auto-reply for feedback submission

export const sendFeedbackAutoReply = async (feedback) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.CLINIC_EMAIL,
      pass: process.env.CLINIC_EMAIL_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `"Rehab & Relief Team" <${process.env.CLINIC_EMAIL}>`,
    to: feedback.email,
    subject: "Thank You for Your Feedback ❤️",
    text: `
Hi ${feedback.name},

Thank you for sharing your feedback with us.
We truly appreciate your time and support.

Our team will review your message carefully.

Warm regards,
Rehab & Relief Clinic Team
    `,
  });
};