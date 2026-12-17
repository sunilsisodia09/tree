import type { Metadata } from "next";
import InfoPage from "@/components/Common/InfoPage";

export const metadata: Metadata = {
  title: "A vibrant life beyond lessons",
  description: "Discover the experiences, friendships and activities that make school life memorable.",
};

export default function Page() {
  return (
    <InfoPage
      eyebrow="Campus Life"
      title="A vibrant life beyond lessons"
      description="Discover the experiences, friendships and activities that make school life memorable."
      introTitle="Every day brings a chance to discover."
      intro="Showcase real school events, student activities, clubs and celebrations with authentic photography."
      cards={[
      { title: "Arts & culture", text: "Add the school's actual cultural activities, celebrations and creative programmes." },
      { title: "Sports & teamwork", text: "Feature verified sporting activities, events and opportunities for participation." },
      { title: "Clubs & interests", text: "List the clubs, societies and student-led activities currently offered." }
      ]}
    />
  );
}
