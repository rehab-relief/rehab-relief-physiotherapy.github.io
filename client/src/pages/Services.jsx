import { useState, useMemo } from "react";
import treatments from "../assets/treatments";
import TreatImg from "../assets/treatment.png";
import ServiceImg from "../assets/services.jpeg";
import { FaHeartPulse } from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";
// import ClinicIn from "../assets/ClinicIn.jpeg";
// import bannerClinic from "../assets/bannerClinic.png";
// import IMG_3515_C from "../assets/IMG_3515.png";

const Services = () => {
  const [search, setSearch] = useState("");

  const filteredTreatments = useMemo(() => {
    return treatments.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <section className="bg-gray-900 text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-20 overflow-x-hidden">

        {/* HEADER */}
<div className="relative rounded-3xl overflow-hidden
                py-16 sm:py-20 lg:py-24
                bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">

  {/* soft blue radial glow */}
  <div className="absolute -top-20 -left-20 w-96 h-96 
                  bg-blue-500/20 blur-[120px] rounded-full"></div>

  {/* subtle pattern overlay */}
  <div className="absolute inset-0 
                  bg-[radial-gradient(circle_at_1px_1px,#ffffff10_1px,transparent_1px)]
                  bg-[size:40px_40px] opacity-20"></div>


  <div className="absolute inset-0
                  bg-linear-to-b 
                  from-black/40 via-transparent to-black/60" />

  {/* Content */}
  <div className="relative z-10 flex items-center justify-center px-4 sm:px-6">
    <div className="text-center max-w-3xl animate-fadeIn">

      <h2 className="text-3xl sm:text-5xl font-bold mb-6
                     bg-linear-to-r from-white to-blue-400
                     bg-clip-text text-transparent">
        Our Physiotherapy Expertise
      </h2>

<p className="flex flex-col sm:flex-row items-center justify-center
              gap-2 sm:gap-3
              text-gray-300 text-sm sm:text-lg
              text-center sm:text-left max-w-2xl mx-auto">
  <FaHeartPulse className="text-yellow-400 text-lg sm:text-xl shrink-0" />
  <span>"We don’t treat reports — we treat patients."</span>
</p>

      <div className="w-28 h-1.5 bg-linear-to-r
                      from-blue-400 to-blue-600
                      mx-auto mt-8 rounded-full shadow-lg shadow-blue-500/30" />
    </div>
  </div>
</div>

       {/*  TREATMENTS & SERVICES  */}
<section className="py-20 px-4 sm:px-6 bg-linear-to-b from-gray-900 to-gray-950">
  <div className="max-w-7xl mx-auto">

    {/* Section Heading */}
    <div className="text-center mb-16 max-w-3xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        Comprehensive Physiotherapy Care
      </h2>
      <p className="text-gray-400 text-sm sm:text-base">
        From pain management to advanced rehabilitation — we provide complete
        physiotherapy solutions under one roof.
      </p>
    </div>

    {/* Two Centered Cards */}
    <div className="grid lg:grid-cols-2 gap-10 items-stretch">

      {/*  WHAT WE TREAT  */}
      <div className="bg-gray-800/60 backdrop-blur-md rounded-3xl
                      p-8 flex flex-col justify-between
                      shadow-xl border border-white/10">

        <div>
          <h3 className="text-2xl font-semibold text-blue-400 mb-6 text-center">
            What We Treat
          </h3>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3
                         text-gray-300 text-sm sm:text-base">
            {[
              "Back, Neck & Shoulder Pain",
              "Knee, Hip & Ankle Pain",
              "Slip Disc & Sciatica",
              "Arthritis (OA / RA)",
              "Frozen Shoulder",
              "Muscle Weakness & Strains",
              "Sports Injuries",
              "Ligament Injuries (ACL, MCL)",
              "Post Surgery / Fracture Rehab",
              "Nerve Pain & Facial Palsy",
              "Plantar Fasciitis",
              "Paralysis Rehabilitation"
            ].map((condition, index) => ((
              <li key={index} className="flex items-center gap-2 ">
                 <FaCheckCircle className="text-blue-500 shrink-0" />
                 {condition}
              </li>
            )))}
          </ul>
        </div>

       
{/* <div className="mt-8 relative rounded-2xl overflow-hidden bg-linear-to-br
                from-blue-900/30 via-gray-900 to-gray-950
                p-4 shadow-inner">

  <img
    src={TreatImg}
    alt="Physiotherapy Treatment"
    className="w-full h-64 object-cover rounded-xl
               transition-transform duration-700
               hover:scale-105"
    loading="lazy"
  />
</div> */}

      </div>

      {/* OUR SERVICES  */}
      <div className="bg-gray-800/60 backdrop-blur-md rounded-3xl
                      p-8 flex flex-col justify-between
                      shadow-xl border border-white/10">

        <div>
          <h3 className="text-2xl font-semibold text-blue-400 mb-6 text-center">
            Our Services & Techniques
          </h3>

          <ul className="space-y-3 text-gray-300 text-sm sm:text-base">
            {[
              "Advanced & Computerised Equipment",
              "Dry Needling Therapy",
              "Cupping Therapy & Taping",
              "IASTM Techniques",
              "Sports Rehabilitation",
              "Posture & Mobility Correction",
              "Strengthening & Fitness Exercises",
            ].map((service, index) => (
              <li key={index} className="flex items-center gap-2">
                <FaCheckCircle className="text-blue-500 shrink-0" /> 
                {service}
              </li>
            ))
            }
          </ul>
        </div>
       
        {/* <div className="mt-8 relative rounded-2xl overflow-hidden bg-linear-to-br
                from-blue-900/30 via-gray-900 to-gray-950
                p-4 shadow-inner">

           <img
            src={ServiceImg} 
            alt="Physiotherapy Treatment"
            className="w-full h-64 object-cover rounded-xl
                       transition-transform duration-700
                       hover:scale-105"
            loading="lazy"
          />
        </div> */}

      </div>

    </div>
  </div>
</section>


        {/*  SEARCH  */}
        <div className="max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search a treatment or service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-700
                       text-sm sm:text-base focus:outline-none
                       focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/*  SERVICES GRID  */}
        {filteredTreatments.length === 0 ? (
          <p className="text-center text-gray-400">
            No services found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredTreatments.map((service) => (
              <div
                key={service.id}
                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg
                           transition-transform duration-300 hover:-translate-y-2"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-44 object-cover"
                  loading="lazy"
                />

                <div className="p-5">
                  <h4 className="text-lg font-semibold mb-2">
                    {service.title}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default Services;
