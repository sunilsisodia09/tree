
import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/Common/PageHero";
import "./faculty.css";

export const metadata: Metadata = {
  title: "Our Faculty | Banyan Tree School",
  description:
    "Meet the dedicated teachers of Banyan Tree School who nurture young minds through joyful learning.",
};

const faculty = [
  {
    name: "Uzma hussain",
    qualification: "Persuing B.com",
    designation: "PPRT",
    subjects: "Mother teacher",
    image: "/Uzma.jpg",
  },
    {
    name: "Shubhangi Thapa ",
    qualification: " b.com and b.ed",
    designation: "Teacher",
    subjects: "All PPRT Subjects",
    image: "/Shubhangi.jpg",
  },
   {
    name: "Shubhangi Sharma  ",
    qualification: " post graduated",
    designation: "PPRT",
    subjects: "Mother Teacher",
    image: "/Shubh.png",
  },
    {
    name: "Smita Chauhan ",
    qualification: "B.Sc( Biotechnology with CBZ), M.A ( English) and B.Ed",
    designation: " PRT",
    subjects: "English, Maths, and Gk",
    image: "/smita.png",
  },
    {
    name: "Anita Bisht",
    qualification: "P.G ( Mathematics) and B.ed",
    designation: "PRT",
    subjects: "Maths and Science",
    image: "/Anita.jpg",
  },
    {
    name: "Bhumika Arya ",
    qualification: " b.com Pursuing",
    designation: "Teacher",
    subjects: "All PPRT subjects.",
    image: "/Bhumika.jpg",
  },
   {
    name: "Neha Gupta ",
    qualification: " B.com, computer diploma ",
    designation: "PRT",
    subjects: "Hindi,Gk, Computer",
    image: "/Neha.jpg",
  },
     {
    name: "Muskan Kanojia ",
    qualification: " MA english literature ",
    designation: "PPRT ",
    subjects: "Mother Teacher",
    image: "/Muskan.jpg",
  },
      {
    name: "-Kiran karmiyal  ",
    qualification: " Graduate, NTT ",
    designation: "PPRT ",
    subjects: "Mother Teacher",
    image: "/Kiran.jpg",
  },
];

export default function FacultyPage() {
  return (
    <main className="faculty-page">
      <PageHero
        eyebrow="MEET OUR TEACHERS"
        title="The People Behind Every Little Achievement"
        description="Meet our caring educators who guide, encourage and inspire children throughout their learning journey."
      />

      <section className="faculty-intro">
        <span>OUR DEDICATED TEAM</span>
        <h2>
          Great Teachers Make
          <span> Learning Special</span>
        </h2>
        <p>
          At Banyan Tree School, our teachers play an important role in
          creating a joyful and encouraging learning environment. They
          support children with care, patience and dedication.
        </p>
      </section>

      <section className="faculty-directory">
        <div className="faculty-directory-heading">
          <span>OUR FACULTY MEMBERS</span>
          <h2>Meet Our Teachers</h2>
          <p>Dedicated educators, inspiring young minds every day.</p>
        </div>

        <div className="faculty-card-grid">
          {faculty.map((teacher) => (
            <article className="school-faculty-card" key={teacher.name}>
              <div className="school-faculty-image">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  sizes="(max-width: 650px) 100vw, 380px"
                />
              </div>

              <div className="school-faculty-details">
                <span className="school-faculty-label">
                  TEACHING FACULTY
                </span>

                <h3>{teacher.name}</h3>

                <div className="school-faculty-info">
                  <div>
                    <span>Qualification</span>
                    <strong>{teacher.qualification}</strong>
                  </div>

                  <div>
                    <span>Designation</span>
                    <strong>{teacher.designation}</strong>
                  </div>

                  <div>
                    <span>Teaching Subjects</span>
                    <strong>{teacher.subjects}</strong>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
