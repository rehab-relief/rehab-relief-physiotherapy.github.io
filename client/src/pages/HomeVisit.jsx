import { useState } from "react";
import { createAppointment } from "../services/appointment.api";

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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.consent) {
      alert("Please accept the consent to proceed.");
      return;
    }
//  WhatsApp message (added)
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

      alert("✅ Appointment booked! Please confirm on WhatsApp.");

      //  Open WhatsApp (added)
      window.open(whatsappURL, "_blank");

    try {
      await createAppointment(formData);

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
    } catch (error) {
      console.error("Appointment Error:", error);
      alert("❌ Failed to book appointment. Please try again.");
    }
  };

  return (
    <section className="min-h-screen bg-gray-900 flex items-center py-24 sm:py-32 px-4">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Left Content */}
        <div className="text-white flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Home Visit Physiotherapy
          </h1>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Book a professional physiotherapy session at your home.
            Our expert will visit you at your preferred date and time.
          </p>

          <ul className="space-y-3 text-gray-300 text-sm">
            <li>✔ Certified Physiotherapist</li>
            <li>✔ Safe & Hygienic Treatment</li>
            <li>✔ Flexible Time Slots</li>
            <li>✔ Personalized Care</li>
          </ul>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 rounded-2xl p-6 md:p-8 shadow-lg space-y-5"
        >
          <h2 className="text-xl font-semibold text-white mb-2">
            Book Home Visit
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white"
          />

          <input
            type="email"
            name="email"
            placeholder="Email (optional)"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white"
          />

          <textarea
            name="address"
            placeholder="Complete Address"
            value={formData.address}
            onChange={handleChange}
            required
            rows="2"
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white"
          />

          <textarea
            name="symptoms"
            placeholder="Problem / Symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            required
            rows="3"
            className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white"
            />
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white"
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
            className="w-full bg-blue-500 py-3 rounded-full text-white font-medium hover:bg-blue-600 transition"
          >
            Submit Appointment Request
          </button>
        </form>
      </div>
    </section>
  );
};

export default HomeVisit;