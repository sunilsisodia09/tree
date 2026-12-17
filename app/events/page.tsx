import type { Metadata } from "next";
import InfoPage from "@/components/Common/InfoPage";

export const metadata: Metadata = {
  title: "What's happening at school",
  description: "Keep up with school announcements, celebrations and important dates.",
};

export default function Page() {
  return (
    <InfoPage
      eyebrow="News & Events"
      title="What's happening at school"
      description="Keep up with school announcements, celebrations and important dates."
      introTitle="Stories from our school community."
      intro="Add verified upcoming events, notices and school announcements with dates and details."
      cards={[
      { title: "School calendar", text: "Publish confirmed academic dates, holidays and important school activities." },
      { title: "Latest events", text: "Share recent school events and highlights with authentic photographs." },
      { title: "Announcements", text: "Post official notices and information relevant to students and families." }
      ]}
    />
  );
}
