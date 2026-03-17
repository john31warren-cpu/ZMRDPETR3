import type { ComponentType, SVGProps } from "react";
import {
  BoltIcon,
  CubeIcon,
  MapPinIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";

export type DeliveryOption = {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "standard",
    title: "Standard Delivery",
    description: "5–7 working days",
    icon: CubeIcon,
  },
  {
    id: "express",
    title: "Express Delivery",
    description: "2–4 working days available",
    icon: BoltIcon,
  },
  {
    id: "bulk",
    title: "Bulk Orders",
    description: "Delivery confirmed after order",
    icon: Squares2X2Icon,
  },
  {
    id: "uk-wide",
    title: "UK Wide Delivery",
    description: "Fast and reliable nationwide service.",
    icon: MapPinIcon,
  },
];
