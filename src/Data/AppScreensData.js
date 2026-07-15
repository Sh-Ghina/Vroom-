import { MapPin, LayoutGrid } from "lucide-react";

import riderImg from "../assets/Image.png";
import driverImg from "../assets/Image (1).png";

export const AppScreensData = [
  {
    id: 1,
    title: "For Riders",
    icon: MapPin,
    image: riderImg,

    features: [
      {
        title: "Book in Seconds",
        description:
          "Intuitive interface designed for speed and clarity.",
      },
      {
        title: "Multiple Vehicle Types",
        description:
          "From budget-friendly economy to luxury sedans.",
      },
    ],
  },

  {
    id: 2,
    title: "For Drivers",
    icon: LayoutGrid,
    image: driverImg,

    features: [
      {
        title: "Optimized Dashboard",
        description:
          "Manage earnings, trips, and ratings in one place.",
      },
      {
        title: "Demand Heatmaps",
        description:
          "Know exactly where and when to find more riders.",
      },
    ],
  },
];