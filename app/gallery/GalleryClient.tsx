
"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import "./gallery.css";

const categories = [
  "All",
  "Campus",
  "Academic",
  "Events",
  "Student Life",
];

const photos = [
  {
    id: 1,
    title: "Our Beautiful Campus",
    description: "A welcoming environment for our little learners.",
    category: "Campus",
    image: "/act/khm.png",
  },
  {
    id: 2,
    title: "Learning Together",
    description: "A happy environment for learning and growth.",
    category: "Academic",
    image: "/act/km.png",
  },
  {
    id: 3,
    title: "Classroom Activities",
    description: "Little learners discovering something new every day.",
    category: "Academic",
    image: "/act/hom.png",
  },

  {
    id: 5,
    title: "Sports and Games",
    description: "Building confidence through fun and teamwork.",
    category: "Student Life",
    image: "/act/gt.png",
  },
  {
    id: 6,
    title: "Games",
    description: "sports",
    category: "Student Life",
    image: "/act/ki.png",
  },
  {
    id: 7,
    title: "School ",
    description: "Making wonderful memories at school.",
    category: "Events",
   image: "/herob.jpeg",
  },
  {
    id: 8,
    title: "Playful Learning",
    description: "Learning through activities, games and exploration.",
    category: "Student Life",
    image: "/act/a.png",
  },
  {
    id: 9,
    title: "Happy Campus Moments",
    description: "Every school day brings a new reason to smile.",
    category: "Campus",
  image: "/heroc.jpeg",
  },
  {
    id: 10,
    title: "Music and Dance",
    description: "Our little performers sharing their talents.",
    category: "Events",
    image: "/heroa.jpeg",
  },
];

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  return (
    <main className="gallery-page">
      <section className="gallery-intro">
        <div className="gallery-page-container">
          <span className="gallery-eyebrow">OUR SCHOOL MEMORIES</span>
          <h1>
            Explore Our <span>Gallery</span>
          </h1>
          <p>
            Every picture tells a story. Explore the special moments,
            achievements and joyful experiences of our little learners
            at Banyan Tree School.
          </p>
        </div>
      </section>

      <section className="gallery-content">
        <div className="gallery-page-container">
          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category
                    ? "gallery-filter active"
                    : "gallery-filter"
                }
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-photo-grid">
            {filteredPhotos.map((photo) => (
              <article className="gallery-photo-card" key={photo.id}>
                <div className="gallery-photo-image">
                  <Image
                    src={photo.image}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 650px) 100vw, 50vw"
                  />

                  <div className="gallery-photo-overlay" />

                  <span className="gallery-photo-category">
                    {photo.category}
                  </span>

                  <div className="gallery-photo-details">
                    <div>
                      <h2>{photo.title}</h2>
                      <p>{photo.description}</p>
                    </div>

                    <button
                      type="button"
                      aria-label={`View ${photo.title}`}
                      className="gallery-expand"
                      onClick={() => setSelectedImage(photo.image)}
                    >
                      <Maximize2 size={19} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <p className="gallery-empty">
              No photographs available in this category yet.
            </p>
          )}
        </div>
      </section>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close preview"
          >
            ×
          </button>

          <div
            className="gallery-lightbox-image"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="School gallery preview"
              fill
              sizes="90vw"
            />
          </div>
        </div>
      )}
    </main>
  );
}
