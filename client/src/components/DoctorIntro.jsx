import { FaUserMd, FaCertificate, FaAward, FaCheckCircle, FaHome } from "react-icons/fa";
import Doc from "../assets/Doc.jpeg";

const DoctorIntro = () => {
  return (
   <section className="relative bg-gray-900 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-gray-950 to-transparent pointer-events-none"></div>

  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

    {/* IMAGE + VISION */}
    <div className="flex flex-col items-center lg:items-start gap-8">

      {/* Doctor Image */}
      <img
        src={Doc}
        alt="Dr. Kanak Singh - Physiotherapy Expert"
        className="w-80 h-80 sm:w-[420px] sm:h-[420px] lg:w-[520px] lg:h-[520px]
                   rounded-3xl object-cover shadow-2xl"
        loading="lazy"
      />

      {/* Vision (always below image) */}
      <div className="bg-gray-800 rounded-xl p-6 max-w-xl">
        <h3 className="text-lg font-semibold mb-2">
          Vision
        </h3>
        <p className="text-gray-400 text-sm sm:text-base">
          To deliver compassionate, evidence-based physiotherapy care that
          empowers patients to achieve long-term mobility, strength, and wellness.
        </p>
        <p className="text-blue-400 italic text-sm sm:text-base">“We don’t treat reports — we treat patients.”</p>
      </div>
    </div>

    {/* CONTENT */}
    <div className="text-center lg:text-left">

      <span className="inline-block mb-4 text-xs sm:text-sm font-semibold tracking-wide
                       bg-blue-500/10 text-blue-400 px-5 py-2 rounded-full">
        Meet Our Expert
      </span>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
        Dr. Kanak Singh (PT)
      </h2>

      <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0">
        Dr Kanak Singh is a Sports Physiotherapy Specialist with advanced
        international certifications including CDNT, CDCT, CSTT, CIAFMT, and CMT.
        She specializes in sports injury rehabilitation, neurological rehab,
        and age-related functional problems.
      </p>

      {/* Credentials */}
      <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">

        <div className="flex items-center gap-2 bg-gray-800 h-10 px-4 rounded-full
                        text-sm whitespace-nowrap">
          <FaUserMd className="text-blue-400 shrink-0" />
          MPT (Physiotherapy)
        </div>

        <div className="flex items-center gap-2 bg-gray-800 h-10 px-4 rounded-full
                        text-sm whitespace-nowrap">
          <FaCertificate className="text-blue-400 shrink-0" />
          Certified Therapist
        </div>

        <div className="flex items-center gap-2 bg-gray-800 h-10 px-4 rounded-full
                        text-sm whitespace-nowrap">
          <FaAward className="text-blue-400 shrink-0" />
          Sports Rehab Specialist
        </div>

        <div className="flex items-center gap-2 bg-gray-800 h-10 px-4 rounded-full
                        text-sm whitespace-nowrap">
          <FaHome className="text-blue-400 shrink-0" />
          Home Visits Available
        </div>

      </div>

      {/* Specializations */}
      <div>
        <h3 className="text-lg font-semibold mb-4">
          Areas of Specialization
        </h3>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-gray-300">
          {[
            "Orthopedic Physiotherapy",
            "Sports Injury Rehabilitation",
            "Post-Surgical Recovery",
            "Neurological Rehabilitation",
            "Chronic Pain Management",
            "Manual Therapy Techniques",
          ].map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <FaCheckCircle className="text-blue-500 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

    </div>
  </div>
</section>

  );
};

export default DoctorIntro;
