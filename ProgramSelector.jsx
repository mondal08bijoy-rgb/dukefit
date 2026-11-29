import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { programs } from "../data/programs";
import Button from "./Button";

export default function ProgramSelector() {
  const [active, setActive] = useState(0);
  const p = programs[active];
  return (
    <div className="program-selector">
      <div className="program-tabs">
        {programs.map((item, i) => (
          <button key={item.id} onClick={() => setActive(i)} className={i === active ? "selected" : ""} data-cursor>
            <span>{item.number}</span>{item.name}
          </button>
        ))}
      </div>
      <div className="program-detail">
        <AnimatePresence mode="wait">
          <motion.div key={p.id} initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -22 }} transition={{ duration: .4 }}>
            <div className="program-meta"><span>{p.subtitle}</span><span>{p.difficulty}</span><span>{p.style}</span></div>
            <h3>{p.name}</h3>
            <p className="lead">{p.description}</p>
            <div className="program-grid">
              <div><small>WHO IT'S FOR</small><p>{p.who}</p></div>
              <div><small>FOCUS</small><p>{p.focus}</p></div>
            </div>
            <div className="week"><small>EXAMPLE WEEK</small>{p.week.map((d, i) => <div key={d}><b>0{i+1}</b><span>{d}</span></div>)}</div>
            <Button to="/membership">START TRAINING</Button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
