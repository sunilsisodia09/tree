
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, BookOpen, Star } from "lucide-react";
import "./welcome-section.css";

export default function WelcomeSection() {
  return (
    <section className="welcome-section">
      <div className="welcome-container">

        {/* LEFT IMAGE */}
        <div className="welcome-image-area">
          <div className="welcome-image">
            <Image
              src="/act/hom.png"
              alt="Children learning and enjoying their time at Banyan Tree School"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="welcome-image-label">
            <div className="welcome-label-icon">
              <Heart size={22} fill="currentColor" />
            </div>
            <div>
              <strong>A Place to Belong</strong>
              <span>A Place to Become</span>
            </div>
          </div>

          <div className="welcome-yellow-shape"></div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="welcome-content">

          <span className="welcome-eyebrow">
            <span></span>
            WELCOME TO BANYAN TREE SCHOOL
          </span>

          <h2>
            Growing Little Minds,
            <span> Creating Bright Futures.</span>
          </h2>

          <p className="welcome-intro">
            A warm welcome to Banyan Tree School, where every child is
            valued, encouraged and inspired to discover the joy of learning.
          </p>

          <p className="welcome-description">
            We believe that childhood is a beautiful journey of exploration,
            imagination and discovery. Our nurturing environment gives
            little learners the freedom to explore, express themselves,
            build friendships and develop essential life skills.
          </p>

          <p className="welcome-description">
            Through playful learning, creative experiences and individual
            attention, we help every child grow with confidence, curiosity
            and happiness.
          </p>

          {/* HIGHLIGHTS */}
          <div className="welcome-highlights">

            <div className="welcome-highlight">
              <div className="welcome-highlight-icon">
                <Heart size={21} />
              </div>
              <div>
                <h4>Care & Nurturing</h4>
                <p>A loving environment for every child.</p>
              </div>
            </div>

            <div className="welcome-highlight">
              <div className="welcome-highlight-icon yellow">
                <BookOpen size={21} />
              </div>
              <div>
                <h4>Joyful Learning</h4>
                <p>Learning through play and discovery.</p>
              </div>
            </div>

            <div className="welcome-highlight">
              <div className="welcome-highlight-icon">
                <Star size={21} />
              </div>
              <div>
                <h4>Holistic Growth</h4>
                <p>Building confidence and creativity.</p>
              </div>
            </div>

          </div>

          <Link href="/about" className="welcome-button">
            Discover Our School
            <ArrowRight size={18} />
          </Link>

          <div className="welcome-signature">
            <span>LEARNING</span>
            <span>•</span>
            <span>GROWING</span>
            <span>•</span>
            <span>THRIVING</span>
          </div>

        </div>
      </div>
    </section>
  );
}
