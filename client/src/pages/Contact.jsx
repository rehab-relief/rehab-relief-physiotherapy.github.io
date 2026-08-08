import axios from "axios";
import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { FaPhone, FaWhatsapp } from "react-icons/fa6";

const API = import.meta.env.VITE_API_BASE_URL;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputRefs = useRef([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendOtp = async () => {
    if (!formData.email) {
      return toast.error("Please enter your email first");
    }

    setLoading(true);
    const toastId = toast.loading("Sending OTP...");

    try {
      await axios.post(`${API}/api/otp/send`, {
        email: formData.email,
      });

      setOtpSent(true);
      toast.success("OTP sent to your email 📩", { id: toastId });

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 200);
    } catch (err) {
      toast.error("Failed to send OTP. Try again.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    const finalOtp = otp.join("");

    if (!finalOtp) {
      return toast.error("Please enter the OTP");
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!verified) {
      return toast.error("Please verify your email first");
    }

    setLoading(true);
    const toastId = toast.loading("Sending your message...");

    try {
      const response = await axios.post(`${API}/api/feedback`, {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        type: "feedback",
      });

      toast.success(
        response.data.message || "Feedback sent successfully 🎉",
        {
          id: toastId,
          duration: 4500, 
        }
      );

      setFormData({ name: "", email: "", message: "" });
      setOtp(["", "", "", "", "", ""]);
      setOtpSent(false);
      setVerified(false);
    } catch (error) {
      toast.error("Failed to send feedback. Try again.", {
        id: toastId,
      });
    } finally {
      setLoading(false);
    }
  };


  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const whatsappNumber = import.meta.env.VITE_CLINIC_WHATSAPP;

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I would like to book a physiotherapy appointment.`
    );
    const link = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(link, "_blank");
  };

  return (
    <section className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto space-y-12 lg:space-y-16">

        {/* MAP + FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

          {/* MAP */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl min-h-[300px] sm:min-h-[400px] border border-gray-800">
            <iframe
              title="Rehab&Relief Clinic Location"
              src="https://maps.google.com/maps?q=28.791862,78.763197&z=15&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* FORM */}
          <div className="bg-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-gray-800">
            <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-center lg:text-left">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />

              <div className="space-y-3">

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />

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
                          onChange={(e) =>
                            handleOtpChange(e.target.value, index)
                          }
                          onKeyDown={(e) =>
                            handleOtpKeyDown(e, index)
                          }
                          className="w-10 h-10 sm:w-12 sm:h-12 text-center text-lg sm:text-xl rounded-md bg-gray-800 border border-gray-700 text-white focus:border-indigo-500 outline-none"
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={verifyOtp}
                      disabled={loading}
                      className="bg-green-600 hover:bg-green-500 transition rounded-xl px-4 py-3 text-sm font-medium shadow-md disabled:opacity-50"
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

              </div>

              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 transition-all rounded-xl py-3 font-medium shadow-lg hover:shadow-indigo-500/20 disabled:opacity-50"
              >
                Submit Message
              </button>

            </form>
          </div>
        </div>

        {/* CLINIC INFO */}
        <div className="bg-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-semibold text-lg mb-2">📍 Clinic Address</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              RehabRelief Physiotherapy Clinic <br />
              Near Main Road, Moradabad <br />
              Uttar Pradesh – 244001
            </p>
            <a
              href="https://maps.google.com/?q=28.791862,78.763197"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-blue-400 text-sm hover:underline"
            >
              Get Directions →
            </a>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2">🕒 Working Hours</h4>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Monday – Saturday</li>
              <li>9:00 AM – 8:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-col gap-3 items-end sm:items-center md:items-center">
          
            <a
              href={`tel:${import.meta.env.VITE_CLINIC_WHATSAPP}`}
              className="inline-flex items-center gap-2
                         bg-blue-600 hover:bg-blue-700
                         text-white font-medium
                         text-sm
                         px-4 py-2.5
                         rounded-full
                         shadow-sm hover:shadow-md
                         transition-all duration-300
                         active:scale-95"
            >
              <FaPhone size={16} className="shrink-0" />
              Get Consultation
            </a>
          
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2
                         bg-linear-to-r from-green-600 to-green-500
                         hover:from-green-500 hover:to-green-400
                         text-white font-medium
                         text-sm
                         px-4 py-2.5
                         rounded-full
                         shadow-sm hover:shadow-md
                         transition-all duration-300
                         active:scale-95"
            >
              <FaWhatsapp size={17} className="shrink-0" />
              Book Appointment
            </button>
          
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
