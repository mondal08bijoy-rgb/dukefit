import { motion } from "framer-motion";
import { images } from "../data/site";
import SectionHeading from "../components/SectionHeading";
import ImageReveal from "../components/ImageReveal";

const principles = [
  ["01", "DISCIPLINE", "The decision to keep showing up matters more than the perfect session."],
  ["02", "CONSISTENCY", "Progress compounds when training becomes part of your rhythm."],
  ["03", "PROGRESS", "Measure what matters. Improve with patience. Build for the long term."],
  ["04", "PURPOSE", "Train with a reason, not just a routine."]
];

export default function About() {
  return <div className="page about-page">
    <div className="page-hero"><div className="eyebrow">THE DUKE PHILOSOPHY</div><h1>TRAIN WITH<br/><span>INTENT.</span></h1><p>Strength is not a single outcome. It is the result of discipline, consistency and a reason to keep going.</p></div>
    <section className="section philosophy-intro"><SectionHeading number="01" label="THE APPROACH" title={"BUILT AROUND<br/><span>THE LONG GAME.</span>"} /><p className="mega-copy">Duke is designed for people who want a better relationship with training — less noise, more clarity, and a place that rewards consistency.</p></section>
    <section className="principles dark-section"><div className="section-inner">{principles.map(([n,t,c])=><motion.div className="principle" key={n} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 25 }} viewport={{ once:true }}><b>{n}</b><h2>{t}</h2><p>{c}</p></motion.div>)}</div></section>
    <section className="section philosophy-image"><ImageReveal src={images.gymInterior02} alt="Duke training environment" /><div className="pullquote">“The goal isn't to look like you train. The goal is to become someone who does.”</div></section>
  </div>;
}
