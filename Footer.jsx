import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="eyebrow">DUKE FITNESS CLUB</div>
          <h2>GET FIT.<br /><span>STAY STRONG.</span></h2>
        </div>
        <div className="footer-links">
          <div><span className="footer-label">EXPLORE</span><Link to="/about">Philosophy</Link><Link to="/programs">Training Lab</Link><Link to="/trainer">Coaches</Link><Link to="/membership">Membership</Link></div>
          <div><span className="footer-label">CONNECT</span><a href={site.socials.instagram}>Instagram</a><a href={site.socials.facebook}>Facebook</a><a href={`mailto:${site.email}`}>Email</a></div>
          <div><span className="footer-label">VISIT</span><p>{site.location}</p><p>{site.hours}</p></div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}. Demo concept.</span>
        <span>WEBSITE CREATED BY <b>{site.creator}</b> · {site.creatorEmail}</span>
      </div>
    </footer>
  );
}
