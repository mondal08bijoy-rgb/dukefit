import { useState } from "react";
import { motion } from "framer-motion";
import { dayPasses } from "../data/memberships";
import Button from "../components/Button";

export default function DayPass() {
  const [active, setActive] = useState(0);
  const pass = dayPasses[active];
  return <div className="page daypass-page">
    <div className="page-hero"><div className="eyebrow">05 / DAY ACCESS</div><h1>STEP<br/><span>INSIDE.</span></h1><p>Not ready for a membership? Start with the room, the equipment and the experience.</p></div>
    <section className="section"><div className="daypass"><div className="daypass-options">{dayPasses.map((p,i)=><button key={p.id} onClick={()=>setActive(i)} className={active===i?"active":""} data-cursor><span>0{i+1}</span><b>{p.duration}</b><em>৳{p.price.toLocaleString()}</em></button>)}</div><motion.div key={pass.id} className="daypass-detail" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}}><div><div className="eyebrow">SELECTED ACCESS</div><h2>{pass.duration}</h2><p>{pass.detail}</p></div><div className="price">৳{pass.price.toLocaleString()}<small>/ access</small></div><Button to="/contact">GET {pass.duration}</Button><small className="demo-note">Demo pricing — replace before launch.</small></motion.div></div></section>
  </div>;
}
