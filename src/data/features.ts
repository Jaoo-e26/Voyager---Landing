import {
  CometIcon,
  OrbitIcon,
  Telescope,
} from "@/components/icons";

export const FEATURE_ITEMS = [
  {
    icon: OrbitIcon,
    title: "LIVE SKY TRACKING",
    description:
      "Follow real-time positions of planets, satellites, and deep-sky objects as they move across your night sky.",
  },
  {
    icon: Telescope,
    title: "GUIDED OBSERVING",
    description:
      "Step-by-step guides help beginners point a telescope with confidence, from setup to first light.",
  },
  {
    icon: CometIcon,
    title: "COMMUNITY REPORTS",
    description:
      "Share sightings and discoveries with a growing network of amateur astronomers around the world.",
  },
] as const;
