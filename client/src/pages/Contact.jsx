import axios from "axios";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/feedback",
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        type: "feedback"
      }
    );

    alert(response.data.message || "Feedback sent successfully!");

    // clear form
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  } catch (error) {
    console.error("Feedback error:", error);
    alert("Failed to send feedback. Try again.");
  }
};


  return (
    <section className="pt-32 pb-20 px-6 bg-gray-950 text-gray-200">
      <div className="max-w-7xl mx-auto space-y-16">

        {/*  MAP + FORM  */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">

          {/*  MAP  */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[320px]">
            <iframe
              title="RehabRelief Clinic Location"
              src="https://maps.google.com/maps?q=28.791862,78.763197&z=15&output=embed"
              className="absolute inset-0 w-full h-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/*  FORM  */}
          <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-2">
              Get in Touch
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Have questions or feedback? Our team is here to help you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="w-full bg-linear-to-r from-blue-600 to-blue-500
                           hover:from-blue-500 hover:to-blue-400
                           transition-all rounded-xl py-3 font-medium shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/*  CLINIC INFO  */}
        <div className="bg-gray-900 rounded-3xl p-10 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Address */}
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
              className="inline-block mt-2 text-blue-400 text-sm hover:underline"
            >
              Get Directions →
            </a>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-2">🕒 Working Hours</h4>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Monday – Saturday</li>
              <li>9:00 AM – 8:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>

          {/* Contact Buttons */}
          <div className="flex flex-col gap-4">
            <a
              href="tel:+919068626641"
              className="text-center bg-linear-to-r from-indigo-600 to-indigo-500
                         hover:from-indigo-500 hover:to-indigo-400
                         transition-all rounded-xl py-3 font-medium shadow-lg"
            >
              📞 Call Clinic
            </a>

            <a
              href="https://wa.me/919068626641?text=Hi%20I%20would%20like%20to%20book%20a%20physiotherapy%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center bg-linear-to-r from-green-600 to-green-500
                         hover:from-green-500 hover:to-green-400
                         transition-all rounded-xl py-3 font-medium shadow-lg"
            >
              💬 WhatsApp Appointment
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
