"use client";

import { categories, questions } from "@/data/questions";
import { getCategoryAnalytics } from "@/lib/analytics";
import { useProgress } from "@/context/ProgressContext";
import CategoryCard from "@/components/CategoryCard";
import SectionHeading from "@/components/SectionHeading";

export default function StudyLibraryPage() {
  const { state } = useProgress();
  return (
    <div>
      <SectionHeading
        eyebrow="Study library"
        title="Pick your next focus."
        description="Every topic uses spaced repetition. Get questions right to see them again at increasing intervals, then master them for good."
      />
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs muted">
        <span
          className="rounded-full px-3 py-1.5"
          style={{
            background: "var(--surface-raised)",
            border: "1px solid var(--border)",
          }}
        >
          {questions.length} curated questions
        </span>
        <span
          className="rounded-full px-3 py-1.5"
          style={{
            background: "var(--surface-raised)",
            border: "1px solid var(--border)",
          }}
        >
          {categories.length} technical categories
        </span>
        <span
          className="rounded-full px-3 py-1.5"
          style={{
            background: "var(--surface-raised)",
            border: "1px solid var(--border)",
          }}
        >
          Progress saved on this device
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard
            key={category.name}
            category={category}
            analytics={getCategoryAnalytics(category.name, state.questionStats)}
          />
        ))}
      </div>
    </div>
  );
}
