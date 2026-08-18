import React from "react";
import { BricsCountry } from "../types";

interface BricsFlagIconProps {
  country: BricsCountry | string;
  className?: string;
  showName?: boolean;
}

export const BricsFlagIcon: React.FC<BricsFlagIconProps> = ({
  country,
  className = "w-5 h-5 rounded-full inline-block object-cover",
  showName = false,
}) => {
  const getFlagDetails = (c: string) => {
    switch (c) {
      case "Brazil":
        return { emoji: "🇧🇷", code: "BRA", color: "bg-emerald-600", label: "Brazil" };
      case "Russia":
        return { emoji: "🇷🇺", code: "RUS", color: "bg-blue-700", label: "Russia" };
      case "India":
        return { emoji: "🇮🇳", code: "IND", color: "bg-amber-600", label: "India" };
      case "China":
        return { emoji: "🇨🇳", code: "CHN", color: "bg-red-600", label: "China" };
      case "South Africa":
        return { emoji: "🇿🇦", code: "ZAF", color: "bg-teal-700", label: "South Africa" };
      case "UAE":
        return { emoji: "🇦🇪", code: "UAE", color: "bg-emerald-800", label: "United Arab Emirates" };
      case "Egypt":
        return { emoji: "🇪🇬", code: "EGY", color: "bg-amber-700", label: "Egypt" };
      case "Ethiopia":
        return { emoji: "🇪🇹", code: "ETH", color: "bg-yellow-600", label: "Ethiopia" };
      case "Iran":
        return { emoji: "🇮🇷", code: "IRN", color: "bg-green-700", label: "Iran" };
      default:
        return { emoji: "🌐", code: "BRICS+", color: "bg-indigo-600", label: "BRICS+ Nations" };
    }
  };

  const details = getFlagDetails(country);

  return (
    <span className="inline-flex items-center gap-1.5 font-medium text-inherit">
      <span className="text-base leading-none select-none" role="img" aria-label={details.label}>
        {details.emoji}
      </span>
      {showName && <span>{country}</span>}
    </span>
  );
};
