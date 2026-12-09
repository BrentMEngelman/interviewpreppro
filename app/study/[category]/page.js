import { notFound } from "next/navigation";
import { categories, getCategoryBySlug, slugifyCategory } from "@/data/questions";
import StudySession from "@/components/StudySession";

export function generateStaticParams() {
  return categories.map((category) => ({ category: slugifyCategory(category.name) }));
}

export default async function CategoryStudyPage({ params }) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();
  return <StudySession category={category} />;
}
