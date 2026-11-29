export default function Ticker() {
  const text = "STRENGTH ✦ DISCIPLINE ✦ CONSISTENCY ✦ PROGRESS ✦";
  return <div className="ticker" aria-label="Duke values"><div>{Array.from({ length: 4 }).map((_, i) => <span key={i}>{text}</span>)}</div></div>;
}
