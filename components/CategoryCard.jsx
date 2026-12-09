import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { slugifyCategory } from "@/data/questions";
import CategoryIcon from "@/components/CategoryIcon";

export default function CategoryCard({ category, analytics }) {
  return (
    <Link href={`/study/${slugifyCategory(category.name)}`} className="surface group rounded-2xl p-5 no-underline transition-all hover:-translate-y-0.5 hover:border-violet-400/50 sm:p-6" style={{ color: "var(--text)" }}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <CategoryIcon category={category} />
        <FiArrowUpRight className="mt-1 subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </div>
      <h3 className="mb-1 text-[15px] font-semibold">{category.name}</h3>
      <p className="mb-5 text-xs leading-5 muted">{category.description}</p>
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="muted">{analytics.total} questions</span>
        <span className="font-semibold">{analytics.mastered} mastered <span className="subtle">· {analytics.progress}%</span></span>
      </div>
      <div className="progress-track" role="progressbar" aria-label={`${category.name} mastery`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={analytics.progress}>
        <div className="progress-fill" style={{ width: `${analytics.progress}%` }} />
      </div>
    </Link>
  );
}
