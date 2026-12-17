
import type { Metadata } from "next";
import ActivityDetail from "@/components/Activities/ActivityDetail";
import "./activity.css";

export const metadata: Metadata = {
  title: "Outdoor Games | Banyan Tree World School",
  description: "Explore outdoor games and active learning experiences.",
};

export default function Page() {
  return <ActivityDetail slug="outdoor-games" />;
}
