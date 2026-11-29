import SectionHeading from "../components/SectionHeading";
import TrainerCard from "../components/TrainerCard";
import { trainers } from "../data/trainers";

export default function Trainers() {
  return <div className="page trainers-page">
    <div className="page-hero"><div className="eyebrow">03 / COACHES</div><h1>THE PEOPLE<br/><span>BEHIND DUKE.</span></h1><p>Coaching should make training clearer, more focused and more sustainable.</p></div>
    <section className="section"><SectionHeading number="01" label="THE TEAM" title={"COACHES<br/><span>WITH PURPOSE.</span>"} /><div className="trainer-directory">{trainers.map(t=><TrainerCard key={t.slug} trainer={t} featured={t.slug === "duke-lead"} />)}</div></section>
  </div>;
}
