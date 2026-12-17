import type { Metadata } from "next";
import InfoPage from "@/components/Common/InfoPage";
import AdmissionForm from "./AdmissionForm";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Enquire about admissions at Banyan Tree School.",
};

export default function AdmissionsPage() {
  return (
    <>
      <InfoPage
        eyebrow="ADMISSIONS"
        title="Begin your journey with us"
        description="Find out about the admission enquiry process and connect with our school team."
        introTitle="A simple first step towards a new beginning."
        intro="Share your details with the school to request admission information. The team can guide you through eligibility, availability and next steps."
        cards={[
          { title: "Make an enquiry", text: "Contact the admissions team to ask about current availability and the application process." },
          { title: "Understand the process", text: "The school will share the correct application steps, timelines and eligibility requirements." },
          { title: "Prepare documents", text: "Request the current official document checklist directly from the admissions office." }
        ]}
      />
      <section className="section section--cream">
        <div className="container" style={{ maxWidth: 760 }}>
          <AdmissionForm />
        </div>
      </section>
    </>
  );
}
