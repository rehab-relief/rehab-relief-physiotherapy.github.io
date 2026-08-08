import React from "react";
import {
  FaXTwitter,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaPhone,
  FaMapLocationDot,
  FaClock,
} from "react-icons/fa6";

import { MdEmail } from "react-icons/md";
const socials = [
  // { name: "X", icon: FaXTwitter, url: "https://x.com" },
  { name: "LinkedIn", icon: FaLinkedinIn, url: "https://www.linkedin.com/in/kanak-singh-rehabandrelief/" },
  { name: "Instagram", icon: FaInstagram, url: "https://www.instagram.com/rehabandreliefphysio" },
  { name: "Facebook", icon: FaFacebookF, url: "https://www.facebook.com/share/18R8oBWYWu/?mibextid=wwXIfr" },
  { name: "YouTube", icon: FaYoutube, url: "https://www.youtube.com/@DrKanakSinghrehab" },
];

const Footer = () => {
  return (
    <footer className="bg-gray-950 border-t border-white/10 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Rehab<span className="text-blue-400">&</span>Relief
          </h2>
          <p className="text-sm leading-relaxed mb-6">
            Rehab&Relief provides personalized physiotherapy and rehabilitation
            services to help you move better and live pain-free.
          </p>

          {/* Social Icons */}
          <div className="flex flex-wrap justify-start gap-3 sm:gap-4">
            {socials.map((social) => (
              <div key={social.name} className="relative group">
                <button
                  type="button"
                  aria-label={social.name}
                  onClick={() =>
                    window.open(
                      social.url,
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full
                  bg-gray-800 text-gray-300
                  transition-transform duration-300
                  hover:scale-105 hover:bg-blue-500 hover:text-white
                  shadow-lg"
                >
                  {React.createElement(social.icon, {
                    className: "text-base sm:text-lg",
                  })}
                </button>

                <span
                  className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap
                  bg-gray-800 text-xs text-white px-2 py-1 rounded
                  opacity-0 scale-90 transition-all duration-300
                  group-hover:opacity-100 group-hover:scale-100"
                >
                  {social.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="/about" className="hover:text-blue-400 transition">About Us</a></li>
            <li><a href="/services" className="hover:text-blue-400 transition">What We Provide</a></li>
            <li><a href="/contact" className="hover:text-blue-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Orthopedic Physiotherapy</li>
            <li>Sports Injury Rehabilitation</li>
            <li>Post-Surgery Recovery</li>
            <li>Neurological Physiotherapy</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm wrap-break-words">
            <li>
              <a
              href="https://maps.google.com/?q=Rehab%26Relief%20Clinic%20India"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-blue-400 transition"
              >
                <span><FaMapLocationDot className="text-blue-500" /></span>
                <span>Rehab & Relief Clinic, India</span>
              </a>
            </li>

            <li>
              <a
                href="tel:+919068626641"
                className="flex items-center gap-2 hover:text-blue-400 transition"
              >
                <span><FaPhone className="text-red-500" /></span>
                <span>+91-9068626641</span>
              </a>
            </li>

            <li>
              <a
                href="mailto:rehabandreliefphysiotherapy@gmail.com"
                className="flex items-center gap-2 hover:text-blue-400 transition"
              >
                <span><MdEmail className="text-blue-500" /></span>
              <span className="break-all">
  rehabandreliefphysiotherapy@gmail.com
</span>

              </a>
              </li>
            <li className="flex items-center gap-2">
              <span><FaClock  /></span> 
              <span> Mon – Sat: 9:00 AM – 9:00 PM</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="border-t border-white/10 py-2 pr-2 text-right text-sm text-gray-500">
        © {new Date().getFullYear()} Rehab&Relief. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
