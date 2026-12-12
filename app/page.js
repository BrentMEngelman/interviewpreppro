"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiActivity,
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiClock,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";
import { categories, slugifyCategory } from "@/data/questions";
import { getCategoryAnalytics, getOverallAnalytics } from "@/lib/analytics";
import { formatAnswerTime } from "@/utils/format";
import { useProgress } from "@/context/ProgressContext";
import CategoryCard from "@/components/CategoryCard";
import SectionHeading from "@/components/SectionHeading";
import StatCard from "@/components/StatCard";

export default function DashboardPage() {
  const { state } = useProgress();
  const analytics = getOverallAnalytics(state.questionStats);
  const continueHref =
    state.studyCategory && state.studyQueue.length
      ? `/study/${slugifyCategory(state.studyCategory)}`
      : "/study";
  const weakAreas = categories
    .map((category) => ({
      category,
      analytics: getCategoryAnalytics(category.name, state.questionStats),
    }))
    .filter(({ analytics: item }) => item.attempts > 0)
    .sort(
      (a, b) =>
        a.analytics.accuracy - b.analytics.accuracy ||
        b.analytics.incorrect - a.analytics.incorrect,
    )
    .slice(0, 3);
  const averageTime = formatAnswerTime(analytics.averageTimeMs);

  return (
    <div>
      <SectionHeading
        eyebrow="Your learning workspace"
        title="Good to see you."
        description="Build lasting interview confidence, one focused session at a time."
      >
        <Link
          href={continueHref}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-violet-400"
        >
          Continue studying <FiArrowRight aria-hidden="true" />
        </Link>
      </SectionHeading>

      <section
        className="mb-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Learning overview"
      >
        <StatCard
          label="Total questions"
          value={analytics.total}
          detail={`Across ${categories.length} technical topics`}
          icon={FiTarget}
          tone="violet"
        />
        <StatCard
          label="Remaining"
          value={analytics.remaining}
          detail="Questions not yet mastered"
          icon={FiActivity}
          tone="blue"
        />
        <StatCard
          label="Mastered"
          value={analytics.mastered}
          detail={`${analytics.masteryPercent}% of your question bank`}
          icon={FiAward}
          tone="green"
        />
        <StatCard
          label="Accuracy"
          value={`${analytics.accuracy}%`}
          detail={`${analytics.attempts} answers · avg ${averageTime}`}
          icon={FiTrendingUp}
          tone="orange"
        />
      </section>

      <section className="mb-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="m-0 text-lg font-bold">Your categories</h2>
            <p className="mb-0 mt-1 text-sm muted">
              Choose a topic and keep your learning streak going.
            </p>
          </div>
          <Link
            href="/study"
            className="whitespace-nowrap text-sm font-semibold text-violet-400 no-underline"
          >
            View all <FiArrowRight className="ml-1 inline" aria-hidden="true" />
          </Link>
        </div>
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.045 } },
          }}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {categories.map((category) => {
            const itemAnalytics = getCategoryAnalytics(
              category.name,
              state.questionStats,
            );
            return (
              <motion.div
                key={category.name}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.25 }}
                className="h-full flex flex-col"
              >
                <CategoryCard category={category} analytics={itemAnalytics} />
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="surface rounded-2xl p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="m-0 text-lg font-bold">Category breakdown</h2>
              <p className="mb-0 mt-1 text-xs muted">
                Mastery progress by topic
              </p>
            </div>
            <FiCheckCircle className="text-violet-400" aria-hidden="true" />
          </div>
          <div className="space-y-5">
            {categories.map((category) => {
              const item = getCategoryAnalytics(
                category.name,
                state.questionStats,
              );
              return (
                <div key={category.name}>
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium">
                      {category.name}
                    </span>
                    <span className="shrink-0 muted">
                      {item.mastered}/{item.total}{" "}
                      <span className="subtle">· {item.progress}%</span>
                    </span>
                  </div>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-label={`${category.name} mastery`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={item.progress}
                  >
                    <div
                      className="progress-fill"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="surface rounded-2xl p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="m-0 text-lg font-bold">Weak areas</h2>
              <p className="mb-0 mt-1 text-xs muted">
                Topics that could use a little more focus
              </p>
            </div>
            <FiClock className="text-amber-300" aria-hidden="true" />
          </div>
          {weakAreas.length ? (
            <div className="space-y-3">
              {weakAreas.map(({ category, analytics: item }, index) => (
                <Link
                  key={category.name}
                  href={`/study/${slugifyCategory(category.name)}`}
                  className="surface-raised flex items-center gap-3 rounded-xl p-3 no-underline transition-colors hover:bg-[var(--surface-hover)]"
                  style={{ color: "var(--text)" }}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-xs font-bold text-amber-300">
                    0{index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold">
                      {category.name}
                    </span>
                    <span className="mt-1 block text-[11px] muted">
                      {item.incorrect} missed ·{" "}
                      {item.attempts
                        ? `${formatAnswerTime(item.averageTimeMs)} avg`
                        : "No timing data"}
                    </span>
                  </span>
                  <span className="text-sm font-bold text-amber-300">
                    {item.accuracy}%
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div
              className="rounded-xl p-4 text-sm leading-6 muted"
              style={{ background: "var(--surface-raised)" }}
            >
              Answer a few questions to see where a little extra practice can
              make the biggest difference.
            </div>
          )}
          <Link
            href="/interview"
            className="mt-5 flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold no-underline"
            style={{ color: "var(--accent)", background: "var(--accent-soft)" }}
          >
            Try a timed interview <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
