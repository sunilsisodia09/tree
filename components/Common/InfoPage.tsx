import Link from "next/link";
import PageHero from "@/components/Common/PageHero";
import SectionHeading from "@/components/Common/SectionHeading";
import { ArrowUpRight } from "lucide-react";

type InfoPageProps = {
  title: string;
  description: string;
  eyebrow?: string;
  introTitle: string;
  intro: string;
  cards: { title: string; text: string }[];
};

export default function InfoPage({ title, description, eyebrow, introTitle, intro, cards }: InfoPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="DISCOVER MORE" title={introTitle} description={intro} />
          <div className="grid-3">
            {cards.map((card) => (
              <article className="surface-card" key={card.title}>
                <span className="eyebrow">BANYAN TREE SCHOOL</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="campus-cta">
        <div className="container campus-cta-inner">
          <div><span className="eyebrow">LET&apos;S CONNECT</span><h2>Want to know more about our school?</h2><p>Speak with our team and explore the next steps.</p></div>
          <Link className="btn" href="/contact">Contact the school <ArrowUpRight size={16}/></Link>
        </div>
      </section>
    </>
  );
}

