import { BrainCircuit } from "lucide-react";
import AIPlanBuilder from "../components/AIPlanBuilder";

export default function AIPlan() {
  return <div className="page ai-page">
    <div className="page-hero ai-hero"><div className="ai-mark"><BrainCircuit size={22}/><span>DUKE AI</span></div><h1>YOUR TRAINING,<br/><span>THINKING AHEAD.</span></h1><p>A front-end demo of a smarter starting point for your training journey.</p></div>
    <section className="section"><AIPlanBuilder /></section>
  </div>;
}
