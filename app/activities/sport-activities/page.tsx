
import type { Metadata } from "next";
import ActivityDetail from "@/components/Activities/ActivityDetail";
import "./activity.css";

export const metadata: Metadata = {
  title: "Sports Activities | Banyan Tree World School",
  description: "Explore sports and physical activities for young learners.",
};

export default function Page() {
  return <ActivityDetail slug="sport-activities" />;
}
