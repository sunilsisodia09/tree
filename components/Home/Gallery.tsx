
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./Gallery.css";

const galleryItems = [
  {
    title: "Classroom Activities",
    description: "Everyday learning and joyful classroom moments.",
    image: "/act/km.png",
    href: "/gallery",
  },
  {
    title: "Sports Activities",
    description: "Little champions enjoying games and activities.",
    image: "/act/acm.png",
    href: "/activities/sport-activities",
  },
  {
    title: "Creative Activities",
    description: "Exploring imagination through art and craft.",
    image: "/act/khm.png",
    href: "/activities/creative-activities",
  },
];

export default function Gallery() {
  return (
    <section className="home-gallery">
      <div className="home-gallery-container">
        <div className="home-gallery-heading">
          <span>OUR GALLERY</span>
          <h2>Little Moments, Beautiful Memories</h2>
          <p>
            A glimpse into the joyful learning experiences and activities
            at Banyan Tree World School.
          </p>
        </div>

        <div className="home-gallery-grid">
          {galleryItems.map((item) => (
            <Link href={item.href} className="home-gallery-card" key={item.title}>
              <div className="home-gallery-image">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="home-gallery-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>
                  Explore <ArrowRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="home-gallery-footer">
          <Link href="/gallery">
            View Full Gallery <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
