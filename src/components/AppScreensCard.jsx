import { CheckCircle2 } from "lucide-react";

const AppScreensCard = ({ title, icon: Icon, image, features }) => {
  return (
    <div
      className="
      rounded-3xl
      border border-indigo-700/40
      bg-[#20284b]
      p-8
      shadow-[0_0_20px_rgba(99,102,241,.2)]
    "
    >
      {/* Header */}

      <div className="mb-10 flex items-center gap-4">
        <Icon className="h-8 w-8 text-slate-200" />

        <h3 className="text-4xl font-bold text-white">
          {title}
        </h3>
      </div>

      {/* Features */}

      <div className="space-y-8">
        {features.map((feature, index) => (
          <div key={index} className="flex gap-4">
            <CheckCircle2 className="mt-1 h-6 w-6 text-slate-300" />

            <div>
              <h4 className="text-xl font-semibold text-white">
                {feature.title}
              </h4>

              <p className="mt-1 text-lg text-slate-400">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Image */}

      <div className="mt-10 overflow-hidden rounded-2xl">
        <img
          src={image}
          alt={title}
          className="h-72 w-full object-cover"
        />
      </div>
    </div>
  );
};

export default AppScreensCard;