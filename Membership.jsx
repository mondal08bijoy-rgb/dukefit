import SectionHeading from "../components/SectionHeading";
import MembershipSelector from "../components/MembershipSelector";

export default function Membership() {
  return <div className="page membership-page">
    <div className="page-hero"><div className="eyebrow">04 / MEMBERSHIP</div><h1>CHOOSE YOUR<br/><span>LEVEL.</span></h1><p>Simple access. More support when you want it. A clear path forward.</p></div>
    <section className="section"><SectionHeading number="01" label="MEMBERSHIPS" title={"YOUR TRAINING.<br/><span>YOUR PACE.</span>"} /><MembershipSelector /></section>
  </div>;
}
