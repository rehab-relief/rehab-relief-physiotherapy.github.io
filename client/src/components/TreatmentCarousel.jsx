import treatments from "../assets/treatments";

const TreatmentCarousel = () => {
  return (
    <section className="bg-gray-900 py-16 overflow-x-hidden overflow-y-hidden">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-10">
        Treatments We Provide
      </h2>

      <div className="relative w-full overflow-visible">
  <div className="flex gap-6 w-max animate-scroll"
  style={{ animationDuration: "40s" }}
  >
    {[...treatments, ...treatments].map((item, index) => (
      <div
        key={index}
        className="min-w-70 bg-gray-800 rounded-xl overflow-hidden shadow-lg
        transition-transform duration-300 ease-out
        hover:scale-105 hover:z-20 hover:shadow-2xl hover:shadow-blue-500/30
        hover:-translate-y-2"
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-40 object-cover"
          // loading="lazy"
        />
        <div className="p-4 text-center">
          <h3 className="text-white font-semibold">{item.title}</h3>
        </div>
      </div>
    ))}
  </div>
</div>

    </section>
  );
};

export default TreatmentCarousel;
