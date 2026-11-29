import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Button({ to, children, variant = "light", onClick, type = "button" }) {
  const className = `btn btn-${variant}`;
  const content = <><span>{children}</span><ArrowUpRight size={15} /></>;
  if (to) return <Link className={className} to={to} data-cursor>{content}</Link>;
  return <button className={className} onClick={onClick} type={type} data-cursor>{content}</button>;
}
