import { Award, HeartPulse, Home, ShieldCheck, Star } from "lucide-react";
import Doc from "../assets/Doc.jpeg";
import ClinicIn from "../assets/ClinicIn.jpeg";
import Clinic2 from "../assets/clinic2.jpeg";
import Clinic3 from "../assets/clinic3.jpeg";
import Camp1 from "../assets/camp1.jpeg";
import Camp2 from "../assets/camp2.jpeg";
import YouTubePreview from "../components/YouTubePreview";
import testimonials from "../assets/Testimonials";
import { FaQuoteLeft, FaStar, FaXmark  } from "react-icons/fa6";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

const About = () => {
  const [selected, setSelected] = useState(null);

  return (
    <main className="bg-gray-950 text-white overflow-hidden">

      {/*  HERO  */}
      <section
        className="relative min-h-[75vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${ClinicIn})` }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/75 to-gray-950"></div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fadeIn">
            Helping You Move Better,
            <span className="text-blue-400">Live Stronger</span>
          </h1>
          <p className="text-gray-300 text-lg animate-fadeIn max-w-3xl mx-auto">
            Trusted physiotherapy care focused on recovery, mobility,
            and long-term wellness — delivered with compassion.
          </p>
        </div>
      </section>

      {/*  OUR APPROACH  */}
      <section className="py-16 px-4 sm:px-6">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10">
      Why Choose Rehab&Relief
    </h2>

    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300 text-left">
      <li className="flex items-start gap-3">
        <Star className="w-5 h-5 mt-1 text-yellow-400 shrink-0" />
        <span>Patient-first assessment and clear diagnosis</span>
      </li>

      <li className="flex items-start gap-3">
        <HeartPulse className="w-5 h-5 mt-1 text-red-400 shrink-0" />
        <span>Evidence-based and ethical physiotherapy care</span>
      </li>

      <li className="flex items-start gap-3">
        <Award className="w-5 h-5 mt-1 text-blue-400 shrink-0" />
        <span>Advanced internationally certified techniques</span>
      </li>

      <li className="flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 mt-1 text-green-400 shrink-0" />
        <span>Personalized rehabilitation plans for long-term recovery</span>
      </li>
    </ul>
  </div>
</section>


      {/*  CLINIC ENVIRONMENT  */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6">
            Our Clinic Environment
          </h2>
          <p className="text-gray-300 text-center max-w-3xl mx-auto mb-12">
            A calm, hygienic, and fully equipped space designed to support
            effective physiotherapy and patient comfort.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[ClinicIn, Clinic2, Clinic3].map((img, i) => (
              <div
                key={i}
                className="relative group overflow-hidden rounded-3xl shadow-xl"
              >
                <img
                  src={img}
                  alt="RehabRelief Clinic"
                  loading="lazy"
                  className="w-full h-64 object-cover
                             group-hover:scale-110 transition duration-700"
                />
                <div
                  className="absolute inset-0 bg-black/20
                             group-hover:bg-black/40 transition"
                ></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  DOCTOR  */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div className="flex justify-center">
            <div className="relative">
              <img
                src={Doc}
                alt="Dr. Kanak Singh"
                className="w-80 h-80 md:w-[420px] md:h-[420px]
                           object-cover rounded-3xl shadow-2xl"
              />
              <span className="absolute -top-4 left-1/2 -translate-x-1/2
                               bg-blue-500 px-6 py-2 rounded-full
                               text-sm font-semibold shadow-lg">
                Meet Our Expert
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Dr. Kanak Singh (PT)
            </h2>
            <p className="text-blue-400 font-medium mb-4">
              Senior Physiotherapist
              <br />
               MPT (Sports) | BPT | CDNT | CDCT | CSTT | CIAFMT
            </p>
            <p className="text-gray-300 text-justify mb-6 leading-relaxed">
              Helping patients recover from pain, injury, and movement problems through precise assessment and evidence-based physiotherapy.

Treating sports injuries, MusculoskeletalConditions, neurological conditions, post-surgical cases, and age-related mobility problems with personalized care.

            </p>

            <h3 className="text-lg font-semibold mb-4">Specializations</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-gray-300">
              {[
                          "Orthopedic Physiotherapy",
                          "Sports Injury Rehabilitation",
                          "Post-Surgical Recovery",
                          "Neurological Rehabilitation",
                          "Geriatric Physiotherapy",
                          "Peadiatric Physiotherapy",
                          "Home Visit Facility"
                        ].map((item, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <FaCheckCircle className="text-blue-500 shrink-0" />
                            {item}
                          </li>
                        ))}
            </ul>
          </div>
        </div>
      </section>

       {/*  COMMUNITY IMPPACT  */}
<section className="py-20 px-6 bg-gray-900">
  <div className="max-w-6xl mx-auto">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* TEXT CONTENT */}
      <div className="order-2 lg:order-1">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Community Care Beyond the Clinic
        </h2>

        <p className="text-gray-300 mb-6 max-w-xl">
          Rehab&Relief actively conducts{" "}
          <span className="text-blue-400 font-medium">
            free physiotherapy camps
          </span>{" "}
          to support communities, promote early recovery, and spread awareness
          about the importance of physiotherapy.
        </p>

        <ul className="text-sm sm:text-base text-gray-300 space-y-3">
          {[
            "Multiple free camps across local communities",
            "Awareness sessions on posture & mobility",
            "Support for elderly & underprivileged patients",
            "Covered by local media & health platforms",
          ].map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <FaCheckCircle className="text-blue-500" />
              {item}
            </li>
          ))
          }
        </ul>
      </div>

      {/* MEDIA CONTENT */}
      <div className="order-1 lg:order-2 space-y-6">

        {/* YouTube Preview (CONSTRAINED SIZE) */}
        <div className="max-w-lg mx-auto">
          <YouTubePreview videoId="_YGBhF4n8ZU" />
        </div>

        {/* CAMP IMAGES */}
        <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
          {[Camp1, Camp2].map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-xl shadow-lg group aspect-4/3"
            >
              <img
                src={img}
                alt="Physiotherapy Camp"
                className="absolute inset-0 w-full h-full object-cover
                           group-hover:scale-110 transition duration-700"
              />
            </div>
          ))}
        </div>

      </div>

    </div>
  </div>
</section>

      {/*  TESTIMONIALS  */}
      <section className="bg-gray-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Patient Success Stories
          </h2>
          <p className="text-gray-400 mt-3">
            Real recovery experiences from our patients
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-gray-900 p-8 rounded-2xl shadow-lg
                         hover:shadow-blue-500/20 transition duration-300
                         flex flex-col"
            >
              <FaQuoteLeft className="text-blue-400 text-3xl mb-4" />

              {/* Short preview */}
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-4 mb-5">
                {t.review}
              </p>

              <button
                onClick={() => setSelected(t)}
                className="text-blue-400 text-sm mb-6 hover:underline"
              >
                Read More
              </button>

              <div className="mt-auto">
                <h4 className="text-white font-semibold">{t.name}</h4>
                <p className="text-blue-400 text-sm mb-2">{t.issue}</p>

                <div className="flex text-yellow-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-gray-900 max-w-lg w-full p-8 rounded-2xl relative shadow-xl">

            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <FaXmark />
            </button>

            <FaQuoteLeft className="text-blue-400 text-3xl mb-5" />

            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              {selected.review}
            </p>

            <h4 className="text-white font-semibold">{selected.name}</h4>
            <p className="text-blue-400 text-sm mb-2">{selected.issue}</p>

            <div className="flex text-yellow-400">
              {Array.from({ length: selected.rating }).map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>

      {/*  CTA  */}
      <section className="py-20 px-6 text-center">
        <Home className="mx-auto text-blue-400 mb-4" size={42} />
        <h2 className="text-3xl font-bold mb-4">
          Physiotherapy at Your Home
        </h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Get expert physiotherapy care in the comfort of your home
          with our trusted home visit service.
        </p>

        <a
          href="/book-appointment"
          className="inline-block bg-blue-500 px-8 py-3 rounded-full
                     text-lg hover:bg-blue-600 transition"
        >
          Book Home Visit
        </a>
      </section>

    </main>
  );
};

export default About;
