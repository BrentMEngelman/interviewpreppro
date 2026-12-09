import test from "node:test";
import assert from "node:assert/strict";
import {
  randomizeQuestionAnswers,
  updateStudyQueue,
} from "../lib/spaced-repetition.js";

const ids = Array.from({ length: 18 }, (_, index) => `Q${index + 1}`);

test("removes a question from the current queue immediately after a correct answer", () => {
  const remaining = updateStudyQueue(ids, "Q1", true);
  assert.equal(remaining.includes("Q1"), false);
  assert.equal(remaining.length, ids.length - 1);
});

test("moves an incorrect question to the queue end", () => {
  const incorrect = updateStudyQueue(ids, "Q1", false);
  assert.equal(incorrect.at(-1), "Q1");
  assert.equal(incorrect.length, ids.length);
});

test("randomizes answer positions while preserving the correct answer", () => {
  const question = {
    id: "Q-test",
    answers: ["First", "Second", "Third", "Fourth"],
    correctAnswer: 1,
    wrongAnswerExplanations: {
      0: "Not first",
      1: "Not second",
      2: "Not third",
      3: "Not fourth",
    },
  };

  const randomized = randomizeQuestionAnswers(question);
  assert.equal(randomized.answers.length, question.answers.length);
  assert.deepEqual(
    [...randomized.answers].sort(),
    [...question.answers].sort(),
  );
  assert.equal(randomized.answers[randomized.correctAnswer], "Second");
  for (let index = 0; index < randomized.answers.length; index += 1) {
    if (index !== randomized.correctAnswer) {
      const originalIndex = question.answers.indexOf(randomized.answers[index]);
      assert.equal(
        randomized.wrongAnswerExplanations[index],
        question.wrongAnswerExplanations[originalIndex],
      );
    }
  }
});
