
import type { Metadata } from "next";
import ActivityDetail from "@/components/Activities/ActivityDetail";
import "../activities.css";

export const metadata: Metadata = {
  title: "Creative Activities | Banyan Tree World School",
  description: "Explore creative learning, art and craft activities.",
};

export default function Page() {
  return <ActivityDetail slug="creative-activities" />;
}
