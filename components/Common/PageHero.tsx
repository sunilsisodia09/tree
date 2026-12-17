
import "./PageHero.css";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export default function PageHero({
  eyebrow = "BANYAN TREE SCHOOL",
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-overlay" />

      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
