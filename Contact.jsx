import { useState } from "react";
import { site } from "../data/site";
import Button from "../components/Button";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", message:"" });
  const update = (k,v)=>setForm(f=>({...f,[k]:v}));
  const submit = e => { e.preventDefault(); if (!form.name || !form.email || !form.message) return; setSent(true); };
  return <div className="page contact-page">
    <div className="page-hero"><div className="eyebrow">06 / CONTACT</div><h1>LET'S TALK<br/><span>TRAINING.</span></h1><p>Questions, memberships, day access or a visit — start here.</p></div>
    <section className="section contact-grid">
      <div className="contact-info"><div><small>LOCATION</small><h3>{site.location}</h3></div><div><small>HOURS</small><h3>{site.hours}</h3></div><div><small>EMAIL</small><h3>{site.email}</h3></div><div><small>PHONE</small><h3>{site.phone}</h3></div></div>
      <div>{sent ? <div className="message-received"><div className="eyebrow">MESSAGE RECEIVED.</div><h2>THANK YOU.</h2><p>This demo form is working. Connect it to your email/backend before launch.</p><button className="text-btn" onClick={()=>setSent(false)}>SEND ANOTHER</button></div> : <form onSubmit={submit} className="contact-form"><label>NAME<input required value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Your name" /></label><label>EMAIL<input required type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com" /></label><label>PHONE<input value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+880..." /></label><label>MESSAGE<textarea required value={form.message} onChange={e=>update("message",e.target.value)} placeholder="Tell us what you're looking for..." rows="5" /></label><Button type="submit">SEND MESSAGE</Button></form>}</div>
    </section>
  </div>;
}
