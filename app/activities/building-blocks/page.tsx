
import type { Metadata } from "next";
import ActivityDetail from "@/components/Activities/ActivityDetail";
import "./activity.css";

export const metadata: Metadata = {
  title: "Building Blocks | Banyan Tree World School",
  description: "Explore creative construction and building block activities.",
};

export default function Page() {
  return <ActivityDetail slug="building-blocks" />;
}
