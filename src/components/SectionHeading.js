export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 font-mono text-2xl font-bold text-ink sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p>}
    </div>
  );
}
