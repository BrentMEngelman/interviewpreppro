import { questions } from "@/data/questions";

export function getOverallAnalytics(questionStats = {}) {
  const total = questions.length;
  const mastered = questions.filter((question) => questionStats[question.id]?.mastered).length;
  const attempts = Object.values(questionStats).reduce((sum, item) => sum + (item.attempts || 0), 0);
  const correct = Object.values(questionStats).reduce((sum, item) => sum + (item.correctCount || 0), 0);
  const incorrect = Object.values(questionStats).reduce((sum, item) => sum + (item.incorrectCount || 0), 0);
  const answerTime = Object.values(questionStats).reduce((sum, item) => sum + (item.totalTimeMs || 0), 0);
  return {
    total,
    remaining: total - mastered,
    mastered,
    attempts,
    correct,
    incorrect,
    accuracy: attempts ? Math.round((correct / attempts) * 100) : 0,
    averageTimeMs: attempts ? Math.round(answerTime / attempts) : 0,
    masteryPercent: total ? Math.round((mastered / total) * 100) : 0,
  };
}

export function getCategoryAnalytics(categoryName, questionStats = {}) {
  const categoryQuestions = questions.filter((question) => question.category === categoryName);
  const mastered = categoryQuestions.filter((question) => questionStats[question.id]?.mastered).length;
  const attempts = categoryQuestions.reduce((sum, question) => sum + (questionStats[question.id]?.attempts || 0), 0);
  const correct = categoryQuestions.reduce((sum, question) => sum + (questionStats[question.id]?.correctCount || 0), 0);
  const incorrect = categoryQuestions.reduce((sum, question) => sum + (questionStats[question.id]?.incorrectCount || 0), 0);
  const timeMs = categoryQuestions.reduce((sum, question) => sum + (questionStats[question.id]?.totalTimeMs || 0), 0);
  return {
    total: categoryQuestions.length,
    mastered,
    remaining: categoryQuestions.length - mastered,
    progress: categoryQuestions.length ? Math.round((mastered / categoryQuestions.length) * 100) : 0,
    attempts,
    correct,
    incorrect,
    accuracy: attempts ? Math.round((correct / attempts) * 100) : 0,
    averageTimeMs: attempts ? Math.round(timeMs / attempts) : 0,
  };
}
