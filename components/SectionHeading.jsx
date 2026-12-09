export default function SectionHeading({ eyebrow, title, description, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-violet-400">{eyebrow}</p>}
        <h1 className="m-0 text-3xl font-bold tracking-tight sm:text-[2.1rem]">{title}</h1>
        {description && <p className="mb-0 mt-2 max-w-2xl text-sm leading-6 muted">{description}</p>}
      </div>
      {children}
    </div>
  );
}
