
"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { school } from "@/data/school";
import "./Home.css";



const heroImages = [
  {
    src: "/heroa.jpeg",
    alt: "Banyan Tree World School campus",
  },
  {
     src: "/herob.jpeg",
    alt: "Students learning at Banyan Tree World School",
  },
  {
     src: "/heroc.jpeg",
    alt: "School activities and student development",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + heroImages.length) % heroImages.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroImages.length);
  };

  return (
    <section className="home-hero">
      <div className="hero-grain" />

      <div className="container hero-layout">

        {/* LEFT CONTENT */}

        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            A PLACE TO BELONG AND BECOME
          </span>

          <h1>
            Where young minds{" "}
            <em>grow</em> into bright futures.
          </h1>

          <p>{school.description}</p>

          <div className="hero-actions">
            <Link className="btn" href="/admissions">
              Explore Admissions
              <ArrowUpRight size={17} />
            </Link>

            <Link className="btn btn--light" href="/about">
              Discover Our School
            </Link>
          </div>

          <div className="hero-note">
            <span className="hero-note-line" />
            Nurturing potential. Inspiring possibility.
          </div>
        </div>

        {/* RIGHT VISUAL */}

        <div className="hero-visual">

          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />

          {/* AUTO IMAGE SLIDER */}

          <div className="hero-image-slider">

            <div
              className="hero-image-track"
              style={{
                transform: `translateX(-${activeSlide * 100}%)`,
              }}
            >
              {heroImages.map((image, index) => (
                <div className="hero-image-slide" key={image.src}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 850px) 100vw, 55vw"
                    className="hero-slide-image"
                  />
                  <div className="hero-image-overlay" />
                </div>
              ))}
            </div>

            {/* 3D DECORATION */}


            {/* SCHOOL STAMP */}

            <div className="hero-stamp">
              <span>BT</span>
              <small>
                LEARN
                <br />
                GROW
                <br />
                THRIVE
              </small>
            </div>

            {/* SLIDER CONTROLS */}

            <div className="hero-slider-controls">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
              >
                <ArrowLeft size={19} />
              </button>

              <div className="hero-slider-dots">
                {heroImages.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={
                      activeSlide === index ? "true" : undefined
                    }
                    className={
                      activeSlide === index ? "active" : ""
                    }
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}

      <a className="hero-scroll" href="#welcome">
        <ArrowDown size={15} />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}
