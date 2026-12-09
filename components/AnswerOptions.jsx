export default function AnswerOptions({ question, selected, onSelect, submitted, label = "Answer choices" }) {
  return (
    <fieldset className="m-0 grid gap-3 border-0 p-0" aria-label={label}>
      {question.answers.map((answer, index) => {
        const isCorrect = submitted && index === question.correctAnswer;
        const isWrong = submitted && selected === index && index !== question.correctAnswer;
        const isSelected = selected === index;
        const classes = ["answer-choice surface flex w-full items-start gap-3 rounded-xl p-4 text-left text-sm leading-6"];
        if (isCorrect) classes.push("answer-correct");
        else if (isWrong) classes.push("answer-wrong");
        else if (isSelected) classes.push("answer-selected");
        return (
          <button key={`${question.id}-${index}`} type="button" className={classes.join(" ")} onClick={() => onSelect(index)} disabled={Boolean(submitted)} aria-pressed={isSelected} aria-label={`Option ${index + 1}: ${answer}${isCorrect ? ", correct answer" : ""}${isWrong ? ", your answer, incorrect" : ""}`}>
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold" style={{ borderColor: isCorrect ? "var(--green)" : isWrong ? "var(--red)" : "var(--border)", color: isCorrect ? "var(--green)" : isWrong ? "var(--red)" : "var(--muted)" }}>
              {String.fromCharCode(65 + index)}
            </span>
            <span className="flex-1">{answer}</span>
          </button>
        );
      })}
    </fieldset>
  );
}
