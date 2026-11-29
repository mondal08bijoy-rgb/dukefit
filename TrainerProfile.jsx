import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { trainers } from "../data/trainers";
import Button from "../components/Button";

export default function TrainerProfile() {
  const { slug } = useParams();
  const t = trainers.find(x => x.slug === slug);
  if (!t) return <div className="not-found"><h1>PROFILE NOT FOUND</h1><Link to="/trainer">BACK TO COACHES</Link></div>;
  return <div className="page profile-page">
    <section className="profile-hero"><div className="profile-image"><img src={t.image} alt={t.name} /></div><div className="profile-copy"><Link to="/trainer" className="back-link"><ArrowLeft size={15}/> ALL COACHES</Link><div className="eyebrow">{t.role}</div><h1>{t.name}</h1><p className="lead">{t.bio}</p><div className="profile-tags">{t.specialties.map(s=><span key={s}>{s}</span>)}</div></div></section>
    <section className="section profile-story"><div><small>COACHING PHILOSOPHY</small><h2>{t.philosophy}</h2></div><blockquote>“{t.quote}”</blockquote><div><small>EXPERIENCE</small><p>{t.experience}</p></div></section>
    <div className="center-cta"><Button to="/membership">TRAIN WITH DUKE</Button></div>
  </div>;
}
