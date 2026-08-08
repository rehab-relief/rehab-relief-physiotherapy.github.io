import React from "react";
import TreatmentCarousel from "../components/TreatmentCarousel";
import DoctorIntro from "../components/DoctorIntro";
import DemoCarousel from "../components/HomeBgCarousel";
import { FaPhone, FaWhatsapp } from "react-icons/fa6";

const Home = () => {

  const whatsappNumber = import.meta.env.VITE_CLINIC_WHATSAPP;

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I would like to book a physiotherapy appointment.`
    );
    const link = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(link, "_blank");
  };
  return (
    <div>
      
       <DemoCarousel>

      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/75 to-gray-950"></div>
      <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-b from-transparent to-gray-950"></div>

      <div className="relative max-w-4xl mx-auto px-6 text-white">
  <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fadeIn">
    Healing Through <span className="text-blue-400">Movement</span>
  </h1>

  <p className="text-gray-300 text-lg mb-5 animate-fadeIn">
    Rehab&Relief provides professional physiotherapy services to help you
    recover faster and live pain-free.
  </p>
       <div className="flex flex-col sm:flex-row gap-3 items-start">

  <a
    href={`tel:${import.meta.env.VITE_CLINIC_WHATSAPP}`}
    className="inline-flex items-center gap-2
               bg-blue-500 hover:bg-blue-700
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

      </DemoCarousel>
      <DoctorIntro />
      <TreatmentCarousel />
      
    </div>
  );
};

export default Home;
