import { shuffle } from "./spaced-repetition.js";

export const QUESTIONS_PER_EXPERT = {
  1: [18],
  2: [11, 7],
  3: [8, 6, 4],
  4: [7, 5, 4, 2],
};

function getDifficultyRank(question) {
  const level = question.careerLevel?.toLowerCase().replaceAll("-", " ").trim();
  if (level === "junior") return 0;
  if (level === "junior to mid level") return 1;
  if (level === "mid" || level === "mid level") return 2;
  if (level === "senior") return 3;
  return 4;
}

export function createInterviewPlan(questionBank, categories, expertCount) {
  const questionCounts = QUESTIONS_PER_EXPERT[expertCount];
  if (!questionCounts) {
    throw new RangeError("An interview must have between one and four experts.");
  }

  const populatedCategories = categories.filter((category) =>
    questionBank.some((question) => question.category === category.name),
  );
  const categoryPairs = [];
  for (let firstIndex = 0; firstIndex < populatedCategories.length; firstIndex += 1) {
    for (let secondIndex = firstIndex + 1; secondIndex < populatedCategories.length; secondIndex += 1) {
      const pair = [populatedCategories[firstIndex], populatedCategories[secondIndex]];
      const pairQuestionCount = questionBank.filter((question) =>
        pair.some((category) => category.name === question.category),
      ).length;
      if (pairQuestionCount >= 18) categoryPairs.push(pair);
    }
  }
  if (!categoryPairs.length) {
    throw new Error("No category pair has enough questions for an 18-question interview.");
  }

  const experts = questionCounts.map((questionCount, index) => ({
    number: index + 1,
    categories: shuffle(categoryPairs)[0].map((category) => category.name),
    questionCount,
  }));
  const assignedQuestions = [];
  const usedQuestionIds = new Set();
  const allocatedCounts = questionCounts.map(() => 0);

  for (let round = 0; round < Math.max(...questionCounts); round += 1) {
    experts.forEach((expert, expertIndex) => {
      if (allocatedCounts[expertIndex] >= expert.questionCount) return;

      const availableQuestions = questionBank.filter(
        (question) =>
          expert.categories.includes(question.category) &&
          !usedQuestionIds.has(question.id),
      );
      if (!availableQuestions.length) return;

      const easiestRank = Math.min(...availableQuestions.map(getDifficultyRank));
      const question = shuffle(
        availableQuestions.filter(
          (candidate) => getDifficultyRank(candidate) === easiestRank,
        ),
      )[0];

      usedQuestionIds.add(question.id);
      allocatedCounts[expertIndex] += 1;
      assignedQuestions.push({
        ...question,
        expertNumber: expert.number,
        expertCategories: expert.categories,
      });
    });
  }

  if (assignedQuestions.length !== 18) {
    throw new Error("The selected expert categories could not supply 18 unique questions.");
  }

  const difficultyRanks = [...new Set(assignedQuestions.map(getDifficultyRank))].sort(
    (first, second) => first - second,
  );
  const orderedQuestions = difficultyRanks.flatMap((rank) =>
    shuffle(assignedQuestions.filter((question) => getDifficultyRank(question) === rank)),
  );

  return { experts, questions: orderedQuestions };
}
