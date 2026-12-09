import test from "node:test";
import assert from "node:assert/strict";
import { categories, questions } from "../data/questions/index.js";
import {
  createInterviewPlan,
  QUESTIONS_PER_EXPERT,
} from "../lib/interview-plan.js";

const difficultyRank = (question) => {
  const level = question.careerLevel.toLowerCase().replaceAll("-", " ").trim();
  if (level === "junior") return 0;
  if (level === "junior to mid level") return 1;
  if (level === "mid" || level === "mid level") return 2;
  if (level === "senior") return 3;
  return 4;
};

test("interview plans contain 18 unique junior-first questions and honor expert allocations", () => {
  for (const expertCount of [1, 2, 3, 4]) {
    const plan = createInterviewPlan(questions, categories, expertCount);

    assert.equal(plan.questions.length, 18);
    assert.equal(new Set(plan.questions.map((question) => question.id)).size, 18);
    assert.equal(plan.experts.length, expertCount);
    assert.deepEqual(
      plan.experts.map((expert) => expert.questionCount),
      QUESTIONS_PER_EXPERT[expertCount],
    );

    for (const expert of plan.experts) {
      assert.equal(expert.categories.length, 2);
      const expertQuestions = plan.questions.filter(
        (question) => question.expertNumber === expert.number,
      );
      assert.equal(expertQuestions.length, expert.questionCount);
      assert.ok(
        expertQuestions.every((question) =>
          expert.categories.includes(question.category),
        ),
      );
    }

    const ranks = plan.questions.map(difficultyRank);
    assert.deepEqual(ranks, [...ranks].sort((first, second) => first - second));
  }
});
