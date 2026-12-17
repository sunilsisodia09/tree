import type { Metadata } from "next";
import InfoPage from "@/components/Common/InfoPage";

export const metadata: Metadata = {
  title: "Grow your career with us",
  description: "Explore opportunities to contribute to a supportive and inspiring school community.",
};

export default function Page() {
  return (
    <InfoPage
      eyebrow="Careers"
      title="Grow your career with us"
      description="Explore opportunities to contribute to a supportive and inspiring school community."
      introTitle="Make a difference through education."
      intro="Add current vacancies, eligibility, application instructions and the official recruitment contact when confirmed."
      cards={[
      { title: "Teaching opportunities", text: "Add verified teaching roles and subject requirements when vacancies are open." },
      { title: "Support roles", text: "List current non-teaching and administration opportunities, if available." },
      { title: "How to apply", text: "Provide the school's official application method and recruitment email." }
      ]}
    />
  );
}
