import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  XCircle,
  MinusCircle,
} from "lucide-react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type TrendType =
  | "optimal"
  | "normal"
  | "slightly-low"
  | "low"
  | "elevated"
  | "poor"
  | "critical"
  | "critical-low"
  | "critical-high"
  | "no-data";

function formatTrendLabel(trend: TrendType) {
  if (!trend || trend === "no-data") return "No Data";

  return trend
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getTrendUI(trend: TrendType) {
  const label = formatTrendLabel(trend);

  switch (trend) {
    case "optimal":
    case "normal":
      return {
        Icon: CheckCircle,
        color: "text-green-500",
        label,
      };

    case "slightly-low":
    case "low":
    case "elevated":
      return {
        Icon: AlertCircle,
        color: "text-yellow-500",
        label,
      };

    case "poor":
      return {
        Icon: AlertTriangle,
        color: "text-orange-500",
        label,
      };

    case "critical":
    case "critical-low":
    case "critical-high":
      return {
        Icon: XCircle,
        color: "text-red-500",
        label,
      };

    case "no-data":
    default:
      return {
        Icon: MinusCircle,
        color: "text-gray-400",
        label,
      };
  }
}
