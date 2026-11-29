import SectionHeading from "../components/SectionHeading";
import ProgramSelector from "../components/ProgramSelector";

export default function Programs() {
  return <div className="page programs-page">
    <div className="page-hero"><div className="eyebrow">02 / TRAINING LAB</div><h1>FIND YOUR<br/><span>METHOD.</span></h1><p>Five distinct training systems. One standard: purposeful work.</p></div>
    <section className="section"><SectionHeading number="01" label="PROGRAMS" title={"TRAINING<br/><span>WITHOUT NOISE.</span>"} /><ProgramSelector /></section>
  </div>;
}
