export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  titleClassName = "",
}) {
  return (
    <div className={className}>
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
        {eyebrow}
      </p>

      <div className="mt-3 h-1 w-10 rounded-full bg-hmif-cyan" />

      <h2
        className={`mt-4 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-4xl ${titleClassName}`}
      >
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
