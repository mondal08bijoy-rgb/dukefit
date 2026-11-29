import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { memberships } from "../data/memberships";
import Button from "./Button";

export default function MembershipSelector() {
  const [annual, setAnnual] = useState(false);
  const [active, setActive] = useState(1);
  const plan = memberships[active];
  return (
    <div className="membership-selector">
      <div className="billing-toggle"><button className={!annual ? "active" : ""} onClick={() => setAnnual(false)}>MONTHLY</button><button className={annual ? "active" : ""} onClick={() => setAnnual(true)}>YEARLY <span>SAVE</span></button></div>
      <div className="membership-list">
        {memberships.map((m, i) => <button key={m.id} className={active === i ? "active" : ""} onClick={() => setActive(i)} data-cursor><span>{m.name}</span><small>{m.label}</small><b>৳{annual ? m.yearly.toLocaleString() : m.monthly.toLocaleString()}<em>/{annual ? "yr" : "mo"}</em></b></button>)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={plan.id + annual} className="membership-detail" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
          <div><div className="eyebrow">SELECTED PLAN</div><h3>{plan.name}</h3><p>{plan.description}</p></div>
          <ul>{plan.features.map(f => <li key={f}>+ {f}</li>)}</ul>
          <Button to="/contact">CHOOSE {plan.name}</Button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
