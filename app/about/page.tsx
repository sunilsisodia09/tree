
import type { Metadata } from "next";
import Image from "next/image";
import InfoPage from "@/components/Common/InfoPage";
import "./about.css";

export const metadata: Metadata = {
  title: "About Banyan Tree School",
  description:
    "Discover the values, leadership, vision and mission of Banyan Tree School.",
};

export default function Page() {
  return (
    <>
      <InfoPage
        eyebrow="Our Story"
        title="About Banyan Tree School"
        description="Discover the values, people and purpose that shape our school community."
        introTitle="An environment where every learner can flourish."
        intro="A strong school culture is built through shared values, thoughtful leadership and a commitment to helping each student find their strengths."
        cards={[
          {
            title: "Our Philosophy",
            text: "We aim to nurture confident, curious and considerate learners through meaningful educational experiences.",
          },
          {
            title: "Our Community",
            text: "Students, families and educators work together to create a welcoming and supportive environment.",
          },
          {
            title: "Our Purpose",
            text: "We want young people to develop the knowledge, character and confidence to contribute positively to the world.",
          },
        ]}
      />

      {/* Leadership Messages */}
      <section className="leadership-section">
        <div className="about-container">

          <div className="about-section-heading">
            <span>OUR LEADERSHIP</span>

            <h2>Guided by Vision, Inspired by Purpose</h2>
            <p>
              The people behind our educational journey inspire us to
              create a positive and meaningful learning environment.
            </p>
          </div>

          {/* Chairman Message */}
          <div className="leader-card">
            <div className="leader-image">
              <Image
                src="/dir.jpeg"
                alt="Chairman of Banyan Tree School"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            <div className="leader-content">
              <span className="leader-label">LEADERSHIP MESSAGE</span>
              <h2>Col. Darshan Kumar</h2>
             <h3>Director&apos;s Message</h3>

              

              <p>
               
An accomplished Indian Army Officer with distinguished service and a strong academic background, holding qualifications in B.A., LL.B., CAIIB, CFA, and MBA. His leadership, discipline, and commitment to excellence contribute to the school&apos;s vision of holistic education and overall student development.
              </p>

              <p>
                We believe that every child has unique abilities.
                Through care, guidance and meaningful learning
                experiences, we hope to help young learners develop
                confidence, curiosity and strong values.
              </p>

              <div className="leader-signature">
                <strong>Chairman</strong>
                <span>Banyan Tree School</span>
              </div>
            </div>
          </div>

          {/* Principal Message */}
          <div className="leader-card leader-reverse">
            <div className="leader-image">
              <Image
                 src="/chair.jpg"
                alt="Principal of Banyan Tree School"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            <div className="leader-content">
              <span className="leader-label">ACADEMIC LEADERSHIP</span>
              <h2>Mr. Pratik Kumar</h2>
            <h3>Principal&apos;s Message</h3>


              <p>
             A Senior Corporate and Media Professional with academic qualifications in B.Com., BCA, and MBA from IMT Ghaziabad, a top-tier institution for business education in India. He brings rich professional experience, strategic leadership, and a strong vision for academic excellence and the holistic development of students.
              </p>

              <p>
                Our focus is to nurture young minds through
                interactive learning, creative exploration and
                positive values, helping children become confident
                and responsible individuals.
              </p>

              <div className="leader-signature">
                <strong>Principal</strong>
                <span>Banyan Tree School</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Vision and Mission */}
      <section className="vision-mission-section">
        <div className="about-container">

          <div className="about-section-heading">
            <span>WHAT GUIDES US</span>
            <h2>Our Vision & Mission</h2>
            <p>
              Our educational philosophy is guided by a vision for
              every child&apos;s future and a mission to make learning
              meaningful every day.
            </p>
          </div>

          <div className="vision-mission-grid">

            <div className="vision-card">
              <div className="vm-icon">01</div>
              <span>OUR VISION</span>
              <h3>Building Bright Futures</h3>
              <p>
                To nurture confident, creative and compassionate
                individuals who love learning, respect others and
                are prepared to embrace the opportunities of
                tomorrow.
              </p>
              <div className="vm-decoration" />
            </div>

            <div className="mission-card">
              <div className="vm-icon">02</div>
              <span>OUR MISSION</span>
              <h3>Learning With Purpose</h3>
              <p>
                To provide a caring and stimulating learning
                environment that encourages curiosity, creativity,
                personal growth and strong values through meaningful
                educational experiences.
              </p>
              <div className="vm-decoration" />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}



