import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, HeartHandshake, Lightbulb, Microscope, Palette, Trophy } from "lucide-react";
import SectionHeading from "@/components/Common/SectionHeading";

const values = [
  { icon: Lightbulb, title: "Curiosity-led learning", text: "Encouraging thoughtful questions, exploration and independent thinking." },
  { icon: HeartHandshake, title: "Character & care", text: "Building empathy, confidence, responsibility and respect for others." },
  { icon: Compass, title: "Room to discover", text: "Helping every learner uncover interests, strengths and new possibilities." },
];

const learning = [
  { icon: BookOpen, title: "Academic excellence", text: "A purposeful learning journey designed to build strong foundations." },
  { icon: Microscope, title: "Learning by doing", text: "Opportunities to investigate, create, collaborate and apply ideas." },
  { icon: Palette, title: "Creative expression", text: "Space for art, culture, communication and imaginative thinking." },
  { icon: Trophy, title: "Beyond the classroom", text: "A balanced school experience through activities and shared experiences." },
];

export function WelcomeSection() {
  return <section className="section" id="welcome"><div className="container welcome-grid">
    <div className="welcome-image"><div className="welcome-image-inner"><span>OUR SCHOOL</span></div><div className="welcome-caption">A community built around possibility.</div></div>
    <div><SectionHeading eyebrow="WELCOME TO BANYAN TREE" title="Growing minds. Grounded values." description="We believe education is about more than what students know. It is about who they become: confident, compassionate and ready to make a meaningful contribution."/><Link href="/about" className="text-link">Know our story <ArrowUpRight size={16}/></Link></div>
  </div></section>;
}

export function ValuesSection() {
  return <section className="section section--cream"><div className="container"><SectionHeading eyebrow="WHAT GUIDES US" title="A thoughtful approach to growing up" description="The best learning environments combine high expectations with encouragement, belonging and the freedom to explore." centered/><div className="grid-3">{values.map(({icon:Icon,title,text})=><article className="surface-card value-card" key={title}><span className="icon-box"><Icon size={23}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

export function LearningSection() {
  return <section className="section"><div className="container"><SectionHeading eyebrow="THE LEARNING EXPERIENCE" title="Learning that reaches beyond lessons" description="A rich school experience gives students different ways to think, make, move, communicate and grow."/><div className="learning-grid">{learning.map(({icon:Icon,title,text},i)=><article className="learning-item" key={title}><span className="learning-number">0{i+1}</span><Icon size={25}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

export function CampusCTA() {
  return <section className="campus-cta"><div className="container campus-cta-inner"><div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Come and discover what makes a school feel like home.</h2><p>Connect with our team to learn more about the school and the admissions journey.</p></div><Link className="btn" href="/admissions">Enquire about admission <ArrowUpRight size={16}/></Link></div></section>;
}
