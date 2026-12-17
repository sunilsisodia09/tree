
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export const activityData = {
  "creative-activities": {
    eyebrow: "CREATIVE LEARNING",
    title: "Creative Activities",
    description:
      "We encourage children to explore their imagination, express their ideas and discover their creative abilities through fun-filled activities.",
    intro: "A world of imagination and creativity",
    details:
      "Creative activities help young children develop imagination, confidence, observation and self-expression. Every activity gives children an opportunity to learn through exploration.",
    features: [
      "Drawing and colouring",
      "Art and craft activities",
      "Paper folding and pasting",
      "Clay modelling",
      "Creative expression",
      "Colour and shape exploration",
    ],
    emoji: "🎨",
    color: "pink",
  },
  "sport-activities": {
    eyebrow: "ACTIVE LITTLE LEARNERS",
    title: "Sports Activities",
    description:
      "Fun physical activities that help children develop coordination, confidence, teamwork and healthy habits.",
    intro: "Building healthy habits through play",
    details:
      "Sports and physical play are an important part of early childhood. Children enjoy movement-based activities while developing balance, coordination and social skills.",
    features: [
      "Fun races and running games",
      "Ball games",
      "Balance and coordination activities",
      "Group games",
      "Movement exercises",
      "Team participation",
    ],
    emoji: "🏃",
    color: "orange",
  },
  "table-floor-toys": {
    eyebrow: "LEARNING THROUGH PLAY",
    title: "Table & Floor Toys",
    description:
      "Engaging play materials that encourage children to explore, build, match, sort and learn through hands-on experiences.",
    intro: "Small toys, big learning experiences",
    details:
      "Table and floor toys make learning interactive. Children develop problem-solving, hand-eye coordination, logical thinking and fine motor skills while playing.",
    features: [
      "Building and stacking toys",
      "Shape sorting",
      "Matching games",
      "Puzzles and blocks",
      "Counting toys",
      "Fine motor activities",
    ],
    emoji: "🧩",
    color: "blue",
  },
  "water-games": {
    eyebrow: "SPLASH & LEARN",
    title: "Water Games",
    description:
      "Supervised water-based play experiences that introduce children to sensory exploration, discovery and joyful learning.",
    intro: "Discovering the joy of water play",
    details:
      "Water play offers children an exciting way to explore textures, movement and simple concepts. Activities are planned with close adult supervision and age-appropriate safety.",
    features: [
      "Water pouring activities",
      "Floating and sinking exploration",
      "Water transfer games",
      "Sensory water play",
      "Colour exploration",
      "Supervised group play",
    ],
    emoji: "💦",
    color: "cyan",
  },
  "building-blocks": {
    eyebrow: "IMAGINE • BUILD • DISCOVER",
    title: "Building Blocks",
    description:
      "Children use building blocks to create, experiment and develop early problem-solving and spatial awareness skills.",
    intro: "Little builders, big ideas",
    details:
      "Building blocks allow children to turn their ideas into creations. Through stacking, arranging and building, they learn about shapes, sizes, balance and patterns.",
    features: [
      "Block towers and structures",
      "Shape and size recognition",
      "Pattern building",
      "Creative construction",
      "Balance and coordination",
      "Team building activities",
    ],
    emoji: "🧱",
    color: "yellow",
  },
  "outdoor-games": {
    eyebrow: "EXPLORE THE OUTDOORS",
    title: "Outdoor Games",
    description:
      "Outdoor play gives children the freedom to move, explore their surroundings, interact with friends and enjoy active learning.",
    intro: "Fresh air, happy minds and active bodies",
    details:
      "Outdoor games support physical development, social interaction and curiosity. Children learn to participate, follow simple instructions and enjoy playing together.",
    features: [
      "Outdoor fun games",
      "Running and movement",
      "Group activities",
      "Nature exploration",
      "Obstacle play",
      "Team participation",
    ],
    emoji: "🌳",
    color: "green",
  },
};

export type ActivitySlug = keyof typeof activityData;

export default function ActivityDetail({
  slug,
}: {
  slug: ActivitySlug;
}) {
  const activity = activityData[slug];

  return (
    <main className="activity-detail-page">
      <section className={`activity-detail-hero ${activity.color}`}>
        <div className="activity-detail-container">
          <Link href="/activities" className="activity-back-link">
            <ArrowLeft size={16} />
            All Activities
          </Link>

          <div className="activity-hero-content">
            <div className="activity-emoji">{activity.emoji}</div>

            <span className="activity-eyebrow">{activity.eyebrow}</span>

            <h1>{activity.title}</h1>

            <p>{activity.description}</p>

            <Link href="/contact" className="activity-cta">
              Enquire About Admission
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="activity-detail-content">
        <div className="activity-detail-container activity-content-grid">
          <div className="activity-content-main">
            <span className="activity-section-label">OUR APPROACH</span>
            <h2>{activity.intro}</h2>
            <p>{activity.details}</p>
          </div>

          <div className="activity-features-card">
            <h3>What Children Explore</h3>

            <ul>
              {activity.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="activity-bottom-cta">
        <div className="activity-detail-container">
          <div>
            <span>LEARNING • GROWING • THRIVING</span>
            <h2>Every day is a new opportunity to discover.</h2>
          </div>

          <Link href="/contact">
            Contact Us <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
