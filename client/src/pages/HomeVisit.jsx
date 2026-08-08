import { useState, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { createAppointment } from "../services/appointment.api";
import Paediatric from "../assets/Paediatric.jpeg";
import { FaCheckCircle } from "react-icons/fa";

const API = import.meta.env.VITE_API_BASE_URL;

const HomeVisit = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    symptoms: "",
    date: "",
    time: "",
    consent: false,
  });

  // Changed OTP from string → array (ONLY change)
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputRefs = useRef([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Reset OTP if email changes
    if (name === "email") {
      setOtpSent(false);
      setVerified(false);
      setOtp(["", "", "", "", "", ""]);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /* SEND OTP */
  const sendOtp = async () => {
    if (!formData.email) {
      return toast.error("Please enter email first");
    }

    setLoading(true);
    const toastId = toast.loading("Sending OTP...");

    try {
      await axios.post(`${API}/api/otp/send`, {
        email: formData.email,
      });

      setOtpSent(true);
      toast.success("OTP sent successfully 📩", { id: toastId });

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 200);
    } catch (err) {
      toast.error("Failed to send OTP. Try again.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  /* VERIFY OTP */
  const verifyOtp = async () => {
    const finalOtp = otp.join("");

    if (!finalOtp) {
      return toast.error("Please enter OTP");
    }

    setLoading(true);
    const toastId = toast.loading("Verifying OTP...");

    try {
      await axios.post(`${API}/api/otp/verify`, {
        email: formData.email,
        otp: finalOtp,
      });

      setVerified(true);
      toast.success("Email verified successfully ✅", { id: toastId });
    } catch (err) {
      toast.error("Invalid OTP ❌", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  /* SUBMIT FORM */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.consent) {
      return toast.error("Please accept the consent to proceed.");
    }

    if (!verified) {
      return toast.error("Please verify your email first.");
    }

    setLoading(true);
    const toastId = toast.loading("Booking appointment...");

    const message = `
New Home Visit Appointment 🏥

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "N/A"}
Address: ${formData.address}
Symptoms: ${formData.symptoms}
Preferred Date & Time: ${formData.date} ${formData.time}

Please confirm availability.
`;

    const clinicNumber = import.meta.env.VITE_CLINIC_WHATSAPP;
    const whatsappURL = `https://wa.me/${clinicNumber}?text=${encodeURIComponent(
      message
    )}`;

    try {
      await createAppointment(formData);

      toast.success(
          "Appointment booked successfully! 🎉 Message us on WhatsApp now for priority confirmation of your preferred slot.",
          {
            id: toastId,
            duration: 4500,
          }
        );
        
        setTimeout(() => {
          window.location.href = whatsappURL;
        }, 4500);

      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
        symptoms: "",
        date: "",
        time: "",
        consent: false,
      });

      setOtp(["", "", "", "", "", ""]);
      setOtpSent(false);
      setVerified(false);
    } catch (error) {
      console.error("Appointment Error:", error);
      toast.error("Failed to book appointment. Try again.", {
        id: toastId,
      });
    } finally {
      setLoading(false);
    }
  };

  /* OTP INPUT HANDLERS */
  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <section className="min-h-screen bg-gray-900 flex items-center py-20 px-4 text-gray-200">
  <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-gray-800">

    {/*  LEFT IMAGE SECTION  */}
    <div className="relative lg:block min-h-[750px]">
      <img
        src={Paediatric}
        alt="Home Visit Physiotherapy"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* Text Over Image */}
      <div className="relative z-10 flex flex-col justify-center h-full px-12 text-white">
        <h1 className="text-4xl xl:text-5xl font-bold mb-6 leading-tight">
          Home Visit Physiotherapy
        </h1>

        <p className="text-gray-200 text-lg mb-8 leading-relaxed max-w-md">
          Book a professional physiotherapy session at your home.
          Our expert will visit you at your preferred date and time.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-gray-300">
          {[
            "Certified Physiotherapist",
            "Safe & Hygienic Treatment",
            "Flexible Time Slots",
            "Personalized Care",
            "Affordable Pricing",
            "Convenience of Home",
          ].map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <FaCheckCircle className="text-blue-500 shrink-0" />
              {feature}
            </li>
          ))
          }
        </ul>
      </div>
    </div>

    {/*  RIGHT FORM SECTION  */}
    <div className="bg-gray-900 p-6 sm:p-8 md:p-12 flex items-center">
      <div className="w-full bg-gray-800 rounded-3xl shadow-xl border border-gray-700 p-6 md:p-8">

        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Book Home Visit
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email (required for verification)"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
          />

          {/*  OTP  */}
          {!otpSent && (
            <button
              type="button"
              onClick={sendOtp}
              disabled={loading}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 transition rounded-xl px-4 py-2 text-sm font-medium shadow-md disabled:opacity-50"
            >
              Send OTP
            </button>
          )}

          {otpSent && !verified && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, index)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    className="w-10 h-10 sm:w-12 sm:h-12 text-center text-lg rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={verifyOtp}
                disabled={loading}
                className="bg-green-600 hover:bg-green-500 transition rounded-md px-4 py-3 text-sm font-medium disabled:opacity-50"
              >
                Verify
              </button>
            </div>
          )}

          {verified && (
            <p className="text-green-400 text-sm font-medium">
              ✅ Email Verified
            </p>
          )}

          <textarea
            name="address"
            placeholder="Complete Address"
            value={formData.address}
            onChange={handleChange}
            required
            rows="2"
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
          />

          <textarea
            name="symptoms"
            placeholder="Problem / Symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            required
            rows="3"
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
            />
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 outline-none"
            />
          </div>

          <label className="flex items-start gap-3 text-sm text-gray-300">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="mt-1"
            />
            <span>
              I agree that my information is safe and secure with Rehab&Relief
              and can be used to contact me for appointment confirmation.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 py-3 rounded-full text-white font-medium hover:bg-blue-600 transition disabled:opacity-50"
          >
            Submit Appointment Request
          </button>
        </form>

      </div>
    </div>

  </div>
</section>
  );
};

export default HomeVisit;