import { FiArrowUpRight } from "react-icons/fi";

export default function StatCard({ label, value, detail, icon: Icon, tone = "violet" }) {
  const tones = {
    violet: "bg-violet-500/15 text-violet-300",
    green: "bg-emerald-500/15 text-emerald-300",
    blue: "bg-sky-500/15 text-sky-300",
    orange: "bg-amber-500/15 text-amber-300",
  };
  return (
    <article className="surface rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${tones[tone] || tones.violet}`}><Icon aria-hidden="true" /></span>
        <FiArrowUpRight className="subtle" aria-hidden="true" />
      </div>
      <p className="mb-1 text-sm muted">{label}</p>
      <p className="m-0 text-3xl font-bold tracking-tight">{value}</p>
      <p className="mb-0 mt-2 text-xs subtle">{detail}</p>
    </article>
  );
}
