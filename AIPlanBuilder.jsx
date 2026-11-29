import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

const goals = ["Build Muscle", "Lose Fat", "Get Stronger", "Improve Fitness"];
const experiences = ["Beginner", "Intermediate", "Advanced"];
const frequencies = ["2–3 days", "4 days", "5 days", "6+ days"];

export default function AIPlanBuilder() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [form, setForm] = useState({ name: "", height: "", weight: "", goal: goals[0], experience: experiences[0], frequency: frequencies[1] });

  const update = (key, value) => setForm(v => ({ ...v, [key]: value }));
  const generate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setResult({ ...form }); }, 1500);
  };

  if (loading) return <div className="ai-loading"><div className="loader-ring" /><p>ANALYZING PROFILE</p><p>BUILDING TRAINING STRUCTURE</p><p>CREATING WEEKLY PLAN</p></div>;

  return (
    <div className="ai-builder">
      <div className="ai-steps">{["PROFILE", "GOAL", "TRAINING", "RESULT"].map((s, i) => <span className={(result ? 4 : step) === i + 1 ? "active" : ""} key={s}>0{i+1} · {s}</span>)}</div>
      <AnimatePresence mode="wait">
        {!result && (
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="ai-form">
            {step === 1 && <><label>NAME<input value={form.name} onChange={e => update("name", e.target.value)} placeholder="Your name" /></label><div className="two-col"><label>HEIGHT<input value={form.height} onChange={e => update("height", e.target.value)} placeholder="e.g. 175 cm" /></label><label>WEIGHT<input value={form.weight} onChange={e => update("weight", e.target.value)} placeholder="e.g. 68 kg" /></label></div></>}
            {step === 2 && <Choice label="PRIMARY GOAL" options={goals} value={form.goal} onChange={v => update("goal", v)} />}
            {step === 3 && <><Choice label="EXPERIENCE" options={experiences} value={form.experience} onChange={v => update("experience", v)} /><Choice label="FREQUENCY" options={frequencies} value={form.frequency} onChange={v => update("frequency", v)} /></>}
            <div className="ai-actions">{step > 1 && <button onClick={() => setStep(step - 1)} className="text-btn">BACK</button>}{step < 3 ? <button onClick={() => setStep(step + 1)} className="btn btn-light">CONTINUE ↗</button> : <button onClick={generate} className="btn btn-light">GENERATE MY PLAN ↗</button>}</div>
          </motion.div>
        )}
        {result && (
          <motion.div key="result" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="ai-result">
            <div className="ai-result-head"><div><div className="eyebrow">DEMO PLAN · {result.name || "DUKE MEMBER"}</div><h3>{result.goal}</h3><p>{result.experience} · {result.frequency}</p></div><button className="text-btn" onClick={() => { setResult(null); setStep(1); }}>START OVER</button></div>
            <div className="ai-result-grid">
              <div><small>WEEKLY STRUCTURE</small><strong>{result.frequency}</strong><p>Strength + focused accessory work, with recovery days between harder sessions.</p></div>
              <div><small>TRAINING FOCUS</small><strong>{result.goal}</strong><p>Prioritize clean technique, progressive effort and sustainable progression.</p></div>
              <div><small>DEMO PROTEIN TARGET</small><strong>~1.6 g/kg/day</strong><p>A general demonstration target; individual needs vary.</p></div>
              <div><small>RECOVERY</small><strong>7–9 hours</strong><p>Sleep, hydration and rest days are part of the plan.</p></div>
            </div>
            <div className="ai-food"><small>BASIC FOOD IDEAS</small><p>Rice + eggs · chicken + vegetables · fish + rice · lentils/chhola · fruit + yogurt</p></div>
            <div className="demo-note">DEMO EXPERIENCE — This fitness and nutrition information is for demonstration purposes only and is not medical advice.</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Choice({ label, options, value, onChange }) {
  return <div className="choice"><small>{label}</small><div>{options.map(o => <button key={o} onClick={() => onChange(o)} className={o === value ? "selected" : ""}>{o}</button>)}</div></div>;
}
