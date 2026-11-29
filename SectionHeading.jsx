export default function SectionHeading({ number, label, title, light = false }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <div className="eyebrow">{number} / {label}</div>
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
    </div>
  );
}
