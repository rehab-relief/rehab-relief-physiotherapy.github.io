import React from "react";
import TreatmentCarousel from "../components/TreatmentCarousel";
import DoctorIntro from "../components/DoctorIntro";
import DemoCarousel from "../components/HomeBgCarousel";

const Home = () => {
  return (
    <div>
      
       <DemoCarousel>

      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/75 to-gray-950"></div>
      <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-b from-transparent to-gray-950"></div>

      <div className="relative max-w-4xl mx-auto px-6 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Healing Through <span className="text-blue-400">Movement</span>
        </h1>

        <p className="text-gray-300 text-lg mb-5">
          Rehab&Relief provides professional physiotherapy services to help you
          recover faster and live pain-free.
        </p>

        <a
          href={`tel:${import.meta.env.VITE_CLINIC_WHATSAPP}`}
          className="inline-block bg-blue-500 px-3 py-1.5 rounded-full text-base hover:bg-blue-600 transition"
        >
          Get Consultation
        </a>
      </div>

      </DemoCarousel>
      <DoctorIntro />
      <TreatmentCarousel />
      
    </div>
  );
};

export default Home;
