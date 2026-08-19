import VisionCard from "../components/VisionCard";
import { visionData } from "../Data/data";

const VisionSection = () => {
  return (
    <section id="about" className=" bg-cream  dark:bg-navy py-37 ">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[4px] text-indigo-600">
            THE VISION
          </p>

          <h2 className="mt-3 text-4xl font-bold text-blue dark:text-cream">
            Innovative Urban Mobility
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-indigo-500"></div>
        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visionData.map((item) => (
            <VisionCard
              key={item.id}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;