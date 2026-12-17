
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Palette,
  Puzzle,
  Heart,
  Star,
  GraduationCap,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./academics.css";

export const metadata: Metadata = {
  title: "Academics | Banyan Tree World School",
  description:
    "Explore Nursery, LKG and UKG learning programmes at Banyan Tree World School.",
};

const classes = [
  {
    title: "Nursery",
    subtitle: "A Happy Beginning",
    image: "/act/nurs.png",
    description:
      "A warm and welcoming first step into school life through play, stories, music and joyful discovery.",
    activities: [
      "Play-based learning",
      "Rhymes and storytelling",
      "Colour recognition",
      "Social interaction",
    ],
  },
  {
    title: "LKG",
    subtitle: "Learning Through Exploration",
  image: "/act/ukg.png",
    description:
      "Children build confidence and curiosity through creative experiences, language activities and hands-on learning.",
    activities: [
      "Early language skills",
      "Number awareness",
      "Art and craft",
      "Learning games",
    ],
  },
  {
    title: "UKG",
    subtitle: "Ready for New Discoveries",
  image: "/act/lkh.png",
    description:
      "A supportive learning environment that develops communication, independent thinking and foundational skills.",
    activities: [
      "Reading readiness",
      "Writing practice",
      "Basic mathematics",
      "Creative projects",
    ],
  },
];

const teachers = [
  {
    name: "Our Caring Teachers",
    role: "Early Years Educators",
   image: "/Bhumika.jpg",
    description:
      "Our educators create a friendly and encouraging environment where every child feels valued.",
  },
  {
    name: "Our Learning Mentors",
    role: "Classroom Educators",
image: "/Muskan.jpg",
    description:
      "Teachers support children&apos;s curiosity through activities, storytelling and meaningful interactions.",
  },
  {
    name: "Our Support Team",
    role: "Early Childhood Team",
    image: "/Uzma.jpg",
    description:
      "Our team works together to make every child&apos;s school experience safe, happy and memorable.",
  },
];

const learningFeatures = [
  {
    icon: Puzzle,
    title: "Play-Based Learning",
    text: "Children explore new concepts through games, activities and joyful experiences.",
  },
  {
    icon: Palette,
    title: "Creative Expression",
    text: "Art, music, drawing and craft encourage imagination and self-expression.",
  },
  {
    icon: BookOpen,
    title: "Foundational Skills",
    text: "Early language, numbers, observation and communication develop naturally.",
  },
  {
    icon: Heart,
    title: "Care & Confidence",
    text: "A nurturing environment helps children feel secure, confident and independent.",
  },
];

export default function AcademicsPage() {
  return (
    <main className="academics-page">

      {/* PAGE HERO */}
      <PageHero
        eyebrow="OUR ACADEMICS"
        title="Little Steps, Big Discoveries"
        description="A joyful learning journey where young minds explore, create, discover and grow with confidence."
      />

      {/* INTRO */}
      <section className="academics-intro section-container">
        <div className="academics-intro-icon">
          <GraduationCap size={35} />
        </div>

        <span className="academics-label">OUR LEARNING APPROACH</span>

        <h2>
          Building Strong Foundations for a
          <span> Bright Future.</span>
        </h2>

        <p>
          At Banyan Tree World School, we believe every child learns
          differently and deserves an environment filled with care,
          encouragement and opportunities to explore. From Nursery to UKG,
          our learning experiences nurture curiosity, creativity,
          communication and confidence while making every school day
          meaningful and enjoyable.
        </p>
      </section>

      {/* CLASSES */}
      <section className="academics-classes">
        <div className="section-container">
          <div className="academics-section-heading">
            <span className="academics-label">OUR EARLY YEARS</span>
            <h2>Learning for Every Little Learner</h2>
            <p>
              Age-appropriate learning experiences that make every stage
              of childhood special.
            </p>
          </div>

          <div className="academics-class-grid">
            {classes.map((item, index) => (
              <article className="academics-class-card" key={item.title}>
                <div className="academics-class-image">
                  <Image
                    src={item.image}
                    alt={`${item.title} students at Banyan Tree World School`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="academics-image"
                  />
                  <span className="academics-class-number">
                    0{index + 1}
                  </span>
                </div>

                <div className="academics-class-info">
                  <h3>{item.title}</h3>
                  <h4>{item.subtitle}</h4>
                  <p>{item.description}</p>

                  <div className="academics-activity-list">
                    {item.activities.map((activity) => (
                      <span key={activity}>
                        <Star size={13} />
                        {activity}
                      </span>
                    ))}
                  </div>

                  <Link href="/contact" className="academics-card-link">
                    Enquire Now <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING FEATURES */}
      <section className="academics-features section-container">
        <div className="academics-section-heading">
          <span className="academics-label">HOW CHILDREN LEARN</span>
          <h2>Learning Beyond Books</h2>
          <p>
            Meaningful experiences that support children&apos;s overall
            development.
          </p>
        </div>

        <div className="academics-feature-grid">
          {learningFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="academics-feature-card" key={feature.title}>
                <div className="academics-feature-icon">
                  <Icon size={27} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* TEACHERS */}
      <section className="academics-teachers">
        <div className="section-container">
          <div className="academics-section-heading">
            <span className="academics-label">THE PEOPLE WHO INSPIRE</span>
            <h2>Meet Our Caring Teachers</h2>
            <p>
              Dedicated educators who make learning a happy and
              encouraging experience for every child.
            </p>
          </div>

          <div className="academics-teacher-grid">
            {teachers.map((teacher) => (
              <article className="academics-teacher-card" key={teacher.name}>
                <div className="academics-teacher-image">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="academics-image"
                  />
                </div>

                <div className="academics-teacher-info">
                  <span>{teacher.role}</span>
                  <h3>{teacher.name}</h3>
                  <p>{teacher.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="academics-cta">
        <div className="academics-cta-content">
          <span>GIVE YOUR CHILD A HAPPY START</span>
          <h2>Every Little Step Begins a Beautiful Journey.</h2>
          <p>
            Discover a nurturing environment where children learn,
            explore and grow every day.
          </p>

          <Link href="/contact" className="academics-btn academics-btn-dark">
            Contact Our School <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}

