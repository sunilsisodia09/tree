
import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "School Gallery | Banyan Tree School",
  description:
    "Explore school events, sports, classroom learning, celebrations and memorable moments at Banyan Tree School.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
