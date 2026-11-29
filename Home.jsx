import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { images, site } from "../data/site";
import Button from "../components/Button";
import Ticker from "../components/Ticker";
import SectionHeading from "../components/SectionHeading";
import ImageReveal from "../components/ImageReveal";
import TrainerCard from "../components/TrainerCard";
import { trainers } from "../data/trainers";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <img className="hero-bg" src={images.gymInterior02} alt="Duke Fitness Club training floor" />
        <div className="hero-overlay" />
        <div className="hero-noise" />
        <div className="hero-content">
          <div className="eyebrow">KHULNA · {site.name}</div>
          <h1><span>DUKE</span><span className="outline">FITNESS</span><span>CLUB</span></h1>
          <div className="hero-bottom"><p>Premium training.<br />Serious coaching.<br />A space designed to make showing up feel different.</p><div className="hero-actions"><Button to="/membership">JOIN DUKE</Button><Button to="/programs" variant="ghost">EXPLORE TRAINING</Button></div></div>
        </div>
        <div className="scroll-cue"><ArrowDownRight size={17} /><span>SCROLL TO EXPLORE</span></div>
      </section>

      <Ticker />

      <section className="section idea-section">
        <SectionHeading number="01" label="THE IDEA" title={"NOT JUST<br/><span>A GYM.</span>"} />
        <div className="idea-copy"><p className="large-copy">Duke is built around a simple belief: training should feel <em>intentional.</em> The room, the coaching, the routine — every detail should make it easier to keep showing up.</p><Button to="/about" variant="dark">DISCOVER THE PHILOSOPHY</Button></div>
      </section>

      <section className="space-section dark-section">
        <div className="section-inner">
          <SectionHeading number="02" label="THE SPACE" title={"BUILT TO<br/><span>MAKE YOU MOVE.</span>"} light />
          <div className="space-grid">
            <ImageReveal src={images.gymInterior01} alt="Duke gym cable station" className="tall" />
            <div className="space-side"><ImageReveal src={images.gymInterior03} alt="Duke gym training floor" /><p>Dark textures. Focused lighting. Serious equipment. A physical environment designed to make training feel like an event worth keeping.</p></div>
          </div>
        </div>
      </section>

      <section className="section behind-section">
        <div className="behind-grid">
          <ImageReveal src={images.team} alt="Duke Fitness Club team" className="behind-image" />
          <div className="behind-copy"><SectionHeading number="03" label="BEHIND THE IDEA" title={"THE PERSON<br/><span>BEHIND DUKE.</span>"} /><p className="large-copy">A gym is more than equipment. It is a point of view — a reason to build a place where people can train with purpose.</p><p className="muted">[EDITABLE STORY] Replace this demo copy with the real founder story, vision and personal philosophy before launch. The supplied team image is used here so the client's real photography stays at the center of the presentation.</p><Button to="/trainer" variant="dark">MEET THE TEAM</Button></div>
        </div>
      </section>

      <section className="section trainers-home dark-section">
        <div className="section-inner"><SectionHeading number="04" label="THE TEAM" title={"COACHING<br/><span>WITH INTENT.</span>"} light /><div className="trainer-grid-home">{trainers.slice(0,3).map((t,i)=><TrainerCard key={t.slug} trainer={t} featured={i===0} />)}</div><div className="center-cta"><Button to="/trainer" variant="ghost">VIEW ALL COACHES</Button></div></div>
      </section>

      <section className="final-cta"><div className="eyebrow">05 / YOUR TURN</div><h2>GET FIT.<br/><span>STAY STRONG.</span></h2><Button to="/membership">JOIN DUKE</Button></section>
    </div>
  );
}
