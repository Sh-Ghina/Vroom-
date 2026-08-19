import FeatureCard from "../components/FeaturesCard";
import { featuresData } from "../Data/FeaturesData";

const FeaturesSection = () => {
  return (
    <section id="features" className="bg-cream dark:bg-navy py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-16 max-w-2xl">
          <h2 className="text-5xl font-bold leading-tight text-blue dark:text-cream">
            Advanced Features for a Superior Experience
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-500">
            We've built Vroom from the ground up to solve the complexities
            of modern travel in dynamic environments.
          </p>
        </div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 ">
          {featuresData.map((feature) => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;