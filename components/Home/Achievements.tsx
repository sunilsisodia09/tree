
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./achievements.css";

export const metadata: Metadata = {
  title: "Achievements | Banyan Tree World School",
  description:
    "Discover the achievements, awards, certificates and special moments of Banyan Tree World School students.",
};

export default function AchievementsPage() {
  return (
    <main className="achievements-page">

      {/* PAGE HERO */}
     

      {/* INTRO SECTION */}
      <section className="achievement-intro section-padding">
        <div className="achievement-intro-image">
          <Image
            src="/act/khm.png"
            alt="Students celebrating their achievements"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          <div className="achievement-image-label">
            <span>Every Child Can Shine</span>
          </div>
        </div>

        <div className="achievement-intro-content">
          <span className="achievement-eyebrow">
            MOMENTS THAT MATTER
          </span>

          <h2>
            Every Child Has
            <span> Something Special</span>
          </h2>

          <p>
            At Banyan Tree World School, we believe that achievement is
            not only about winning awards. It is also about learning
            something new, showing courage, expressing creativity and
            growing with confidence.
          </p>

          <p>
            We celebrate every milestone and encourage our children to
            explore their abilities, discover their interests and enjoy
            every step of their learning journey.
          </p>

          <Link href="/contact" className="achievement-btn">
            Join Our School
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

   

    </main>
  );
}
