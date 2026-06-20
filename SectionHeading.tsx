export default function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-navy-100/75">{desc}</p>}
    </div>
  );
}
