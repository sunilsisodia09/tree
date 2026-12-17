
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  Quote,
  Heart,
  MessageCircle,
  ArrowRight,
  Users,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./reviews.css";

export const metadata: Metadata = {
  title: "Parent Reviews & Testimonials | Banyan Tree School",
  description:
    "Read parent testimonials and experiences about learning, care and activities at Banyan Tree School.",
};

const reviews = [
  {
    name: "A Happy Parent",
    relation: "Parent",
    image: "/images/reviews/parent-1.jpg",
    review:
      "We appreciate the caring environment and the attention given to children&apos;s learning and development. It is wonderful to see our child becoming more confident every day.",
  },
  {
    name: "A Proud Parent",
    relation: "Parent",
    image: "/images/reviews/parent-2.jpg",
    review:
      "The school provides a joyful atmosphere where children get opportunities to learn, play and explore. We are happy with our child&apos;s progress.",
  },
  {
    name: "A Grateful Parent",
    relation: "Parent",
    image: "/images/reviews/parent-3.jpg",
    review:
      "The teachers are supportive and encourage children to participate in different activities. We value the positive learning environment.",
  },
];



export default function ReviewsPage() {
  return (
    <main className="reviews-page">
    

      <section className="reviews-intro">
        <div className="reviews-intro-content">
          <span className="reviews-eyebrow">
            <Heart size={16} />
            TRUST â€¢ CARE â€¢ GROWTH
          </span>

          <h2>
            A School Journey
            <span> Built on Trust</span>
          </h2>

          <p>
            Choosing a school is an important decision for every family.
            At Banyan Tree School, we value the trust parents place in us
            and believe that a child&apos;s growth is a journey we take together.
          </p>

          <p>
            We are grateful to our parent community for being part of our
            journey of learning, growing and thriving.
          </p>

          <Link href="/contact" className="reviews-main-btn">
            Connect With Us <ArrowRight size={18} />
          </Link>
        </div>

        <div className="reviews-intro-visual">
          <div className="reviews-quote-circle">
            <Quote size={44} />
          </div>
          <h3>Little Steps, Lasting Memories</h3>
          <p>
            Building confidence, nurturing curiosity and celebrating
            every child&apos;s journey.
          </p>
          <div className="reviews-decoration">BT</div>
        </div>
      </section>

     

      <section className="reviews-testimonials">
        <div className="reviews-heading">
          <span>FAMILY EXPERIENCES</span>
          <h2>What Parents Say About Us</h2>
          <p>
            A few words of appreciation from our school community.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-card-top">
                <div className="review-stars" aria-label="Sample testimonial">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                </div>
                <Quote size={30} className="review-quote-icon" />
              </div>

              <p className="review-text">â€œ{review.review}â€</p>

              <div className="review-author">
                <div className="review-author-image">
                  <Image
                    src={review.image}
                    alt={review.name}
                    fill
                    sizes="56px"
                  />
                </div>

                <div>
                  <h3>{review.name}</h3>
                  <span>{review.relation}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}

