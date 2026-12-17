
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Palette,
  Trophy,
  Puzzle,
  Droplets,
  Blocks,
  Trees,
} from "lucide-react";
import "./activities.css";
export const metadata: Metadata = {
  title: "Activities | Banyan Tree World School",
  description:
    "Explore creative activities, sports, water games and playful learning at Banyan Tree World School.",
};

const activities = [
  {
    title: "Creative Activities",
    description:
      "Children explore their imagination through art, craft, colours and creative expression.",
    href: "/activities/creative-activities",
    image: "/images/activities/creative-activities.jpg",
    icon: Palette,
    number: "01",
    color: "pink",
  },
  {
    title: "Sports Activities",
    description:
      "Fun physical activities help children develop coordination, confidence and teamwork.",
    href: "/activities/sport-activities",
    image: "/images/activities/sports-activities.jpg",
    icon: Trophy,
    number: "02",
    color: "orange",
  },
  {
    title: "Table & Floor Toys",
    description:
      "Puzzles, toys and interactive games encourage logical thinking and problem-solving.",
    href: "/activities/table-floor-toys",
    image: "/images/activities/table-floor-toys.jpg",
    icon: Puzzle,
    number: "03",
    color: "yellow",
  },
  {
    title: "Water Games",
    description:
      "Enjoy playful water experiences that support sensory exploration and discovery.",
    href: "/activities/water-games",
    image: "/images/activities/water-games.jpg",
    icon: Droplets,
    number: "04",
    color: "blue",
  },
  {
    title: "Building Blocks",
    description:
      "Building and construction play develops creativity, imagination and spatial awareness.",
    href: "/activities/building-blocks",
    image: "/images/activities/building-blocks.jpg",
    icon: Blocks,
    number: "05",
    color: "green",
  },
  {
    title: "Outdoor Games",
    description:
      "Outdoor play gives children opportunities to explore, move and learn together.",
    href: "/activities/outdoor-games",
    image: "/images/activities/outdoor-games.jpg",
    icon: Trees,
    number: "06",
    color: "purple",
  },
];

export default function ActivitiesPage() {
  return (
    <main className="activities-page">

      {/* HERO SECTION */}
      <section className="activities-hero">
        <div className="activities-hero-decoration activities-decoration-one" />
        <div className="activities-hero-decoration activities-decoration-two" />

        <div className="activities-container">
          <span className="activities-eyebrow">
            LEARNING THROUGH PLAY
          </span>

          <h1>
            Little Activities,
            <br />
            <span>Big Discoveries</span>
          </h1>

          <p>
            Every day is an opportunity to explore, create and grow.
            Discover the joyful activities that make learning exciting
            at Banyan Tree World School.
          </p>

          <Link href="#activity-list" className="activities-hero-btn">
            Explore Activities <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ACTIVITIES SECTION */}
      <section className="activities-section" id="activity-list">
        <div className="activities-container">

          <div className="activities-section-heading">
            <span className="activities-section-label">
              OUR ACTIVITIES
            </span>

            <h2>
              Explore, Play & <span>Learn</span>
            </h2>

            <p>
              A balanced mix of fun and meaningful experiences
              designed for growing minds.
            </p>
          </div>

          <div className="activities-grid">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <Link
                  href={activity.href}
                  className={`activity-card activity-${activity.color}`}
                  key={activity.number}
                >
                  <div className="activity-card-image">
                    <Image
                      src={activity.image}
                      alt={activity.title}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    />

                    <span className="activity-card-number">
                      {activity.number}
                    </span>

                    <span className="activity-card-icon">
                      <Icon size={22} />
                    </span>
                  </div>

                  <div className="activity-card-content">
                    <h3>{activity.title}</h3>

                    <p>{activity.description}</p>

                    <span className="activity-card-link">
                      Explore Activity
                      <ArrowRight size={17} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="activities-bottom">
        <div className="activities-container">
          <span className="activities-bottom-label">
            GROWING THROUGH EXPERIENCES
          </span>

          <h2>
            Every Child Has a
            <br />
            <span>World of Possibilities</span>
          </h2>

          <p>
            We believe that happy experiences create confident,
            curious and creative learners.
          </p>

          <Link href="/contact" className="activities-bottom-btn">
            Connect With Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}


