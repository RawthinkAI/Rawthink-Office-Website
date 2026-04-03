export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-text md:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-base leading-8 text-text/70 md:text-lg">{description}</p>}
    </div>
  );
}
