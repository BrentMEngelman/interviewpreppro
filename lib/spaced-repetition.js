export function updateStudyQueue(queue, questionId, isCorrect) {
  const remaining = queue.filter((id, index) => index > 0 && id !== questionId);
  if (!isCorrect) return [...remaining, questionId];
  return remaining;
}

export function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function randomizeQuestionAnswers(question) {
  const originalIndexes = shuffle(question.answers.map((_, index) => index));
  const wrongAnswerExplanations = question.wrongAnswerExplanations
    ? Object.fromEntries(
        originalIndexes.map((originalIndex, randomizedIndex) => [
          randomizedIndex,
          question.wrongAnswerExplanations[originalIndex],
        ]).filter(([, explanation]) => explanation),
      )
    : undefined;

  return {
    ...question,
    answers: originalIndexes.map((originalIndex) => question.answers[originalIndex]),
    correctAnswer: originalIndexes.indexOf(question.correctAnswer),
    ...(wrongAnswerExplanations ? { wrongAnswerExplanations } : {}),
  };
}
