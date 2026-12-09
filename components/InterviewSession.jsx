"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiClock, FiPlay, FiTarget, FiXCircle } from "react-icons/fi";
import { categories, questions } from "@/data/questions";
import { createInterviewPlan, QUESTIONS_PER_EXPERT } from "@/lib/interview-plan";
import { randomizeQuestionAnswers } from "@/lib/spaced-repetition";
import { useProgress } from "@/context/ProgressContext";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import AnswerOptions from "@/components/AnswerOptions";

const DURATION_SECONDS = 15 * 60;

export default function InterviewSession() {
  const { state, recordInterviewAnswer, saveInterviewResult } = useProgress();
  const [phase, setPhase] = useState("intro");
  const [expertCount, setExpertCount] = useState(1);
  const [experts, setExperts] = useState([]);
  const [runQuestions, setRunQuestions] = useState([]);
  const [order, setOrder] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [responses, setResponses] = useState([]);
  const [skippedIds, setSkippedIds] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [report, setReport] = useState(null);
  const questionStartedAt = useRef(Date.now());
  const currentQuestion = order[index];
  const submitted = responses.find((response) => response.id === currentQuestion?.id);

  const finishSession = useCallback((finalResponses, timeRemaining) => {
    if (phase !== "active") return;
    const correct = finalResponses.filter((response) => response.isCorrect).length;
    const result = {
      correct,
      total: runQuestions.length,
      score: runQuestions.length ? Math.round((correct / runQuestions.length) * 100) : 0,
      passed: runQuestions.length > 0 && correct / runQuestions.length >= 0.7,
      timeUsed: DURATION_SECONDS - timeRemaining,
      skippedIds,
      incorrectIds: runQuestions.filter((question) => !finalResponses.some((response) => response.id === question.id && response.isCorrect)).map((question) => question.id),
    };
    saveInterviewResult(result);
    setReport(result);
    setPhase("report");
  }, [phase, runQuestions, skippedIds, saveInterviewResult]);

  useEffect(() => {
    if (phase !== "active") return undefined;
    const timerId = window.setInterval(() => setSecondsLeft((remaining) => Math.max(0, remaining - 1)), 1000);
    return () => window.clearInterval(timerId);
  }, [phase]);

  useEffect(() => {
    if (phase === "active" && secondsLeft === 0) finishSession(responses, 0);
  }, [phase, secondsLeft, responses, finishSession]);

  useEffect(() => {
    questionStartedAt.current = Date.now();
  }, [index, phase]);

  const start = () => {
    const plan = createInterviewPlan(questions, categories, expertCount);
    const randomizedQuestions = plan.questions.map(randomizeQuestionAnswers);
    setExperts(plan.experts);
    setRunQuestions(randomizedQuestions);
    setOrder(randomizedQuestions);
    setIndex(0);
    setSelected(null);
    setResponses([]);
    setSkippedIds([]);
    setSecondsLeft(DURATION_SECONDS);
    setReport(null);
    setPhase("active");
  };

  const submitAnswer = useCallback(() => {
    if (!currentQuestion || selected === null || submitted) return;
    const isCorrect = selected === currentQuestion.correctAnswer;
    const elapsedMs = Math.max(0, Date.now() - questionStartedAt.current);
    const response = {
      id: currentQuestion.id,
      selected,
      selectedAnswer: currentQuestion.answers[selected],
      correctAnswer: currentQuestion.answers[currentQuestion.correctAnswer],
      isCorrect,
      elapsedMs,
    };
    const nextResponses = [...responses, response];
    setResponses(nextResponses);
    recordInterviewAnswer(currentQuestion.id, isCorrect, elapsedMs);
    setSelected(null);
    if (nextResponses.length === runQuestions.length) finishSession(nextResponses, secondsLeft);
    else setIndex((current) => current + 1);
  }, [currentQuestion, selected, submitted, responses, runQuestions.length, recordInterviewAnswer, finishSession, secondsLeft]);

  const skipQuestion = useCallback(() => {
    if (!currentQuestion || skippedIds.includes(currentQuestion.id)) return;
    setSkippedIds((previous) => [...previous, currentQuestion.id]);
    setOrder((previous) => [...previous, currentQuestion]);
    setSelected(null);
    setIndex((current) => current + 1);
  }, [currentQuestion, skippedIds]);

  useKeyboardShortcuts({
    onSelect: (choiceIndex) => { if (phase === "active" && !submitted) setSelected(choiceIndex); },
    onConfirm: submitAnswer,
    enabled: phase === "active",
  });

  if (!state.hydrated) return <div className="surface h-64 animate-pulse rounded-3xl" aria-label="Loading interview mode" />;

  if (phase === "intro") {
    return (
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface relative overflow-hidden rounded-3xl p-7 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
        <p className="mb-3 text-xs font-bold uppercase tracking-[.17em] text-violet-400">Interview simulation</p>
        <h1 className="mb-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">Ready to put your knowledge to the test?</h1>
        <p className="mb-8 max-w-xl text-sm leading-6 muted">Choose 1–4 experts. Each receives two randomly selected categories, and questions start at Junior level before progressing to harder levels. Skip tough questions to revisit them later.</p>
        <div className="mb-8 grid max-w-lg grid-cols-3 gap-3">
          {[["18", "questions"], ["15 min", "time limit"], ["70%", "pass mark"]].map(([value, label]) => <div key={label} className="surface-raised rounded-xl p-4"><p className="m-0 text-xl font-bold">{value}</p><p className="mb-0 mt-1 text-xs muted">{label}</p></div>)}
        </div>
        <div className="mb-7 max-w-lg">
          <label htmlFor="expert-count" className="mb-2 block text-sm font-semibold">Number of experts</label>
          <select id="expert-count" value={expertCount} onChange={(event) => setExpertCount(Number(event.target.value))} className="surface rounded-xl border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", color: "var(--text)" }}>
            {[1, 2, 3, 4].map((count) => <option key={count} value={count}>{count} {count === 1 ? "expert" : "experts"}</option>)}
          </select>
          <p className="mb-0 mt-2 text-xs muted">Question allocation: {QUESTIONS_PER_EXPERT[expertCount].map((count, index) => `Expert ${index + 1}: ${count}`).join(" · ")}</p>
        </div>
        <button onClick={start} className="rounded-xl bg-violet-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-violet-400"><FiPlay className="mr-2 inline" aria-hidden="true" /> Start interview</button>
        {state.interviewHistory.length > 0 && <p className="mb-0 mt-5 text-xs muted">Best recent score: {Math.max(...state.interviewHistory.map((attempt) => attempt.score))}%</p>}
      </motion.section>
    );
  }

  if (phase === "report" && report) {
    const incorrectQuestions = runQuestions.filter((question) => report.incorrectIds.includes(question.id));
    const minutes = Math.floor(report.timeUsed / 60);
    const seconds = report.timeUsed % 60;
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <section className="surface mb-6 rounded-3xl p-7 text-center sm:p-10">
          <span className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${report.passed ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>{report.passed ? <FiCheckCircle aria-hidden="true" /> : <FiTarget aria-hidden="true" />}</span>
          <p className="mb-2 text-xs font-bold uppercase tracking-[.17em] text-violet-400">Interview report</p>
          <h1 className="mb-2 text-3xl font-bold">{report.passed ? "You passed. Great work!" : "Keep building your edge."}</h1>
          <p className="mb-7 text-sm muted">{report.passed ? "You met the 70% benchmark. Keep practicing to make it second nature." : "You’re making progress. Review the answers below and give it another go."}</p>
          <div className="mx-auto grid max-w-xl grid-cols-3 gap-3">
            {[[`${report.score}%`, "Score"], [`${report.correct}/${report.total}`, "Correct"], [`${minutes}:${String(seconds).padStart(2, "0")}`, "Time used"]].map(([value, label]) => <div key={label} className="surface-raised rounded-xl p-4"><p className="m-0 text-2xl font-bold">{value}</p><p className="mb-0 mt-1 text-xs muted">{label}</p></div>)}
          </div>
        </section>
        <div className="mb-4 flex items-center justify-between"><h2 className="m-0 text-lg font-bold">Review incorrect answers</h2><span className="text-sm muted">{incorrectQuestions.length} to revisit</span></div>
        {incorrectQuestions.length ? <div className="space-y-3">{incorrectQuestions.map((question) => {
          const response = responses.find((item) => item.id === question.id);
          return <article key={question.id} className="surface rounded-2xl p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-rose-400"><FiXCircle aria-hidden="true" /> {question.category}</div>
            <h3 className="mb-4 text-sm font-semibold leading-6">{question.question}</h3>
            <p className="mb-1 text-xs text-rose-400">Your answer: {response ? response.selectedAnswer : report.skippedIds.includes(question.id) ? "Skipped — I don’t know" : "Not answered before time expired"}</p>
            <p className="mb-3 text-xs text-emerald-400">Correct: {response?.correctAnswer || question.answers[question.correctAnswer]}</p>
            <p className="mb-0 text-sm leading-6 muted">{question.explanation}</p>
          </article>;
        })}</div> : <div className="surface rounded-2xl p-6 text-center text-sm muted">Perfect run — there are no incorrect answers to review.</div>}
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={start} className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-400">Try another round <FiArrowRight className="ml-2 inline" aria-hidden="true" /></button>
          <Link href="/" className="rounded-xl border px-5 py-3 text-sm font-semibold no-underline" style={{ borderColor: "var(--border)", color: "var(--text)" }}>Back to dashboard</Link>
        </div>
      </motion.div>
    );
  }

  const minutesLeft = Math.floor(secondsLeft / 60);
  const secondsRemainder = secondsLeft % 60;
  const progress = runQuestions.length ? Math.round((responses.length / runQuestions.length) * 100) : 0;
  if (!currentQuestion) return null;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-2 text-sm muted no-underline"><FiArrowLeft aria-hidden="true" /> Exit interview</Link>
        <div className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${secondsLeft < 60 ? "bg-rose-500/15 text-rose-300" : "surface"}`} aria-label={`${minutesLeft} minutes and ${secondsRemainder} seconds remaining`}>
          <FiClock aria-hidden="true" /> {minutesLeft}:{String(secondsRemainder).padStart(2, "0")}
        </div>
      </div>
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-xs muted"><span>Question {Math.min(index + 1, runQuestions.length)} of {runQuestions.length} · {responses.length} answered</span><span>{progress}%</span></div>
        <div className="progress-track" role="progressbar" aria-label="Interview questions answered" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
      </div>
      <AnimatePresence mode="wait">
        <motion.section key={currentQuestion.id} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -15 }} className="surface rounded-3xl p-5 sm:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-400">Expert {currentQuestion.expertNumber} · {currentQuestion.expertCategories.join(" / ")}</p>
          <p className="mb-4 text-xs font-medium muted">{currentQuestion.category}</p>
          <h1 className="mb-7 text-xl font-semibold leading-8 tracking-tight sm:text-2xl">{currentQuestion.question}</h1>
          <AnswerOptions question={currentQuestion} selected={selected} onSelect={setSelected} label="Interview answer choices" />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-xs subtle"><kbd className="rounded border px-1.5 py-1" style={{ borderColor: "var(--border)" }}>1–4</kbd> choose <span className="mx-1">·</span><kbd className="rounded border px-1.5 py-1" style={{ borderColor: "var(--border)" }}>Enter</kbd> submit</p>
            <button onClick={submitAnswer} disabled={selected === null} className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40">
              {responses.length + 1 === runQuestions.length ? "Finish interview" : "Lock in answer"} <FiArrowRight className="ml-2 inline" aria-hidden="true" />
            </button>
            <button type="button" onClick={skipQuestion} disabled={skippedIds.includes(currentQuestion.id)} className="rounded-xl border px-4 py-3 text-sm font-semibold transition-colors hover:bg-[var(--surface-raised)] disabled:cursor-not-allowed disabled:opacity-50" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
              {skippedIds.includes(currentQuestion.id) ? "Choose an answer to finish" : "I don’t know"}
            </button>
          </div>
        </motion.section>
      </AnimatePresence>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs subtle"><FiTarget aria-hidden="true" /> Answers are final once submitted</p>
    </div>
  );
}
