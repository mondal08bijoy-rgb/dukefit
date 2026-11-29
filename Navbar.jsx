import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site, images } from "../data/site";

const links = [
  ["/", "Home"], ["/about", "The Philosophy"], ["/programs", "Training Lab"],
  ["/trainer", "Coaches"], ["/membership", "Memberships"], ["/ai-plan", "Duke AI"],
  ["/day-pass", "Day Access"], ["/location", "Find Us"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={images.logo} alt={`${site.name} logo`} />
          <span><b>DUKE</b><small>FITNESS CLUB</small></span>
        </Link>
        <nav className="desktop-nav">
          {links.map(([to, label]) => <Link key={to} className={loc.pathname === to ? "active" : ""} to={to}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link className="nav-cta" to="/membership">JOIN NOW <span>↗</span></Link>
          <button className="menu-btn" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-menu-inner">
              <div className="eyebrow">DUKE FITNESS CLUB · {site.location}</div>
              {links.map(([to, label], i) => (
                <motion.div key={to} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                  <Link to={to} onClick={() => setOpen(false)}>{label}<span>0{i + 1}</span></Link>
                </motion.div>
              ))}
              <Link className="mobile-join" to="/membership" onClick={() => setOpen(false)}>JOIN DUKE ↗</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
