import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function TrainerCard({ trainer, featured = false }) {
  return (
    <Link className={`trainer-card ${featured ? "featured" : ""}`} to={`/trainers/${trainer.slug}`} data-cursor>
      <div className="trainer-image"><img src={trainer.image} alt={`${trainer.name}, ${trainer.role}`} /><span className="trainer-arrow"><ArrowUpRight /></span></div>
      <div className="trainer-info"><div><small>{trainer.role}</small><h3>{trainer.name}</h3></div><span>VIEW PROFILE</span></div>
    </Link>
  );
}
