import test from "node:test";
import assert from "node:assert/strict";
import { categories, questions } from "../data/questions/index.js";

test("question bank questions use listed categories and have four valid choices", () => {
  const categoryNames = new Set(categories.map((category) => category.name));
  assert.ok(questions.length >= 18);
  assert.equal(categoryNames.size, categories.length);
  for (const question of questions) {
    assert.ok(categoryNames.has(question.category), `${question.id} should use a listed category`);
    assert.equal(
      question.answers.length,
      4,
      `${question.id} should have four choices`,
    );
    assert.ok(
      question.correctAnswer >= 0 && question.correctAnswer < 4,
      `${question.id} should have one valid correct choice`,
    );
    assert.equal(
      Object.keys(question.wrongAnswerExplanations).length,
      3,
      `${question.id} should explain each distractor`,
    );
  }
});
