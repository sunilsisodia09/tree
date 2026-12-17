
"use client";

import { useState } from "react";
import { Plus, Minus, CalendarDays } from "lucide-react";
import "./news-events.css";

const events = [
  {
    title: "Annual Sports Day",
    date: "Upcoming Event",
    description:
      "A joyful celebration of sports, fitness and teamwork. Children participate in fun races, games and exciting activities that encourage confidence and sportsmanship.",
  },
  {
    title: "Republic Day Celebration",
    date: "School Celebration",
    description:
      "Our little learners celebrate the spirit of India through patriotic songs, creative activities, performances and colourful classroom celebrations.",
  },
  {
    title: "Parent–Teacher Meeting",
    date: "Parent Connect",
    description:
      "An opportunity for parents and teachers to connect, discuss children's learning progress and work together towards their overall development.",
  },
  {
    title: "Annual Day Celebration",
    date: "School Celebration",
    description:
      "A special day filled with music, dance, performances and memorable moments as our children showcase their talents.",
  },
  {
    title: "Fun Activities & Learning Week",
    date: "School Activities",
    description:
      "A week of creative experiences, storytelling, art, games and hands-on activities designed to make learning joyful.",
  },
];

export default function NewsEvents() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="bt-news-section">
      <div className="bt-news-container">

        <div className="bt-news-heading">
          <span className="bt-news-eyebrow">
            <CalendarDays size={15} />
            LIFE AT BANYAN TREE SCHOOL
          </span>

          <h2>
            News & <span>Upcoming Events</span>
          </h2>

          <p>
            Discover school activities, celebrations, achievements
            and special moments from our learning community.
          </p>
        </div>

        <div className="bt-news-list">
          {events.map((event, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                className={`bt-news-item ${isOpen ? "active" : ""}`}
                key={event.title}
              >
                <button
                  type="button"
                  className="bt-news-question"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span>{event.title}</span>

                  <span className="bt-news-toggle">
                    {isOpen ? (
                      <Minus size={23} />
                    ) : (
                      <Plus size={23} />
                    )}
                  </span>
                </button>

                <div
                  className={`bt-news-answer ${
                    isOpen ? "show" : ""
                  }`}
                >
                  <div className="bt-news-answer-inner">
                    <span className="bt-news-date">
                      {event.date}
                    </span>

                    <p>{event.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bt-news-bottom">
          <span></span>
          <p>
            Every day is a new opportunity to learn and grow at
            <strong> Banyan Tree School.</strong>
          </p>
          <span></span>
        </div>

      </div>
    </section>
  );
}
