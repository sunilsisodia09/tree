import type { Metadata } from "next";
import ActivityDetail from "@/components/Activities/ActivityDetail";
import "./activity.css";

export const metadata: Metadata = {
  title: "Water Games | Banyan Tree World School",
  description: "Explore fun water games and sensory learning activities for young children.",
};

export default function WaterGamesPage() {
  return <ActivityDetail slug="water-games" />;
}
