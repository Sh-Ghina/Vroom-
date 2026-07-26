import { benefits } from "../Data/BenefitData";
import { useState } from "react";
import driver from "../assets/Image (2).png";
import Button from "../components/Button";
import DriverApplicationModal from '../components/DriverApplicationsModal';

const BecomeDriver = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-[#f8f8fc] py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row">

        {/* Left */}

        <div className="flex-1">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-indigo-600">
            JOIN OUR TEAM
          </p>

          <h2 className="text-5xl font-bold leading-tight text-slate-900">
            Drive with Vroom
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">
            Join Syria's leading ride-hailing network. Set your own
            schedule, earn competitive rates, and be part of the future
            of urban mobility.
          </p>

          {/* Benefits */}

          <div className="mt-10 flex flex-wrap gap-8">

            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-2"
                >
                  <Icon
                    size={18}
                    className="text-indigo-600"
                  />

                  <span className="font-medium text-slate-700">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

        <Button
        className="mt-5 px-2"
        onClick={() => setOpen(true)}
      >
        Start Your Application
      </Button>

      <DriverApplicationModal
        open={open}
        onClose={() => setOpen(false)}
      />
        </div>

        {/* Right */}

        <div className="flex-1">

          <div className="overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
            <img
              src={driver}
              alt="Driver"
              className="h-full w-full object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default BecomeDriver;