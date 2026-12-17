
import type { Metadata } from "next";
import ActivityDetail from "@/components/Activities/ActivityDetail";
import "./activity.css";

export const metadata: Metadata = {
  title: "Table and Floor Toys | Banyan Tree World School",
  description: "Discover play-based learning through toys and puzzles.",
};

export default function Page() {
  return <ActivityDetail slug="table-floor-toys" />;
}
