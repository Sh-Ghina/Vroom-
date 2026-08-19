import AppScreensCard from "../components/AppScreensCard";
import { AppScreensData } from "../Data/AppScreensData";

const AppScreensSection = () => {
  return (
    <section id="screens" className="bg-[#11193d] py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
        {AppScreensData.map((item) => (
          <AppScreensCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default AppScreensSection;