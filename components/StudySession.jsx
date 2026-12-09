"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiAward, FiCheckCircle, FiClock, FiRotateCcw, FiTarget } from "react-icons/fi";
import { questions as questionBank } from "@/data/questions";
import { getCategoryAnalytics } from "@/lib/analytics";
import { useProgress } from "@/context/ProgressContext";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { randomizeQuestionAnswers } from "@/lib/spaced-repetition";
import AnswerOptions from "@/components/AnswerOptions";

export default function StudySession({ category }) {
  const { state, startStudy, resetStudyCategory, recordStudyAnswer } = useProgress();
  const categoryQuestions = useMemo(() => questionBank.filter((question) => question.category === category.name), [category.name]);
  const [currentId, setCurrentId] = useState(null);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(null);
  const [achievement, setAchievement] = useState(null);
  const questionTitle = useRef(null);
  const questionStartedAt = useRef(Date.now());
  const question = categoryQuestions.find((item) => item.id === currentId);
  const randomizedQuestion = useMemo(
    () => question ? randomizeQuestionAnswers(question) : null,
    [question],
  );
  const queue = state.studyCategory === category.name ? state.studyQueue : [];
  const analytics = getCategoryAnalytics(category.name, state.questionStats);

  useEffect(() => {
    if (!state.hydrated) return;
    if (state.studyCategory !== category.name) {
      startStudy(category.name, categoryQuestions.map((item) => item.id));
      setCurrentId(null);
      setSelected(null);
      setSubmitted(null);
      return;
    }
    if (currentId === null && queue.length) setCurrentId(queue[0]);
  }, [state.hydrated, state.studyCategory, category.name, categoryQuestions, queue, currentId, startStudy]);

  useEffect(() => {
    if (currentId) {
      questionStartedAt.current = Date.now();
      questionTitle.current?.focus();
    }
  }, [currentId]);

  useEffect(() => {
    if (!achievement) return undefined;
    const timerId = window.setTimeout(() => setAchievement(null), 4000);
    return () => window.clearTimeout(timerId);
  }, [achievement]);

  const submitAnswer = useCallback(() => {
    if (!question || !randomizedQuestion || selected === null || submitted) return;
    const isCorrect = selected === randomizedQuestion.correctAnswer;
    const elapsedMs = Math.max(0, Date.now() - questionStartedAt.current);
    const previousStats = state.questionStats[question.id];
    if (isCorrect && !previousStats?.mastered) {
      setAchievement(analytics.mastered + 1 === analytics.total ? `${category.name} mastered` : "Question mastered");
    }
    setSubmitted({ isCorrect, selected, elapsedMs });
    recordStudyAnswer(question.id, isCorrect, elapsedMs);
  }, [question, randomizedQuestion, selected, submitted, state.questionStats, analytics.mastered, analytics.total, category.name, recordStudyAnswer]);

  const nextQuestion = useCallback(() => {
    if (!submitted) return;
    const nextId = state.studyQueue[0] || null;
    setCurrentId(nextId);
    setSelected(null);
    setSubmitted(null);
  }, [submitted, state.studyQueue]);

  useKeyboardShortcuts({
    onSelect: (index) => { if (!submitted && randomizedQuestion) setSelected(index); },
    onConfirm: submitted ? nextQuestion : submitAnswer,
    enabled: Boolean(randomizedQuestion),
  });

  if (!state.hydrated || state.studyCategory !== category.name) {
    return <div className="surface animate-pulse rounded-3xl p-8" aria-label="Loading study session"><div className="mb-5 h-4 w-1/4 rounded bg-[var(--surface-hover)]" /><div className="mb-8 h-8 w-3/4 rounded bg-[var(--surface-hover)]" /><div className="h-48 rounded-2xl bg-[var(--surface-hover)]" /></div>;
  }

  if (!question) {
    return (
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface rounded-3xl p-8 text-center sm:p-12">
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-3xl text-emerald-300"><FiCheckCircle aria-hidden="true" /></span>
        <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-emerald-400">Session complete</p>
        <h2 className="mb-2 text-2xl font-bold">Excellent work.</h2>
        <p className="mx-auto mb-7 max-w-md text-sm leading-6 muted">{analytics.mastered === analytics.total ? "You have mastered every question in this category. Come back later to keep your knowledge fresh." : "You’ve reached the end of this round. Keep reviewing to turn missed questions into mastered concepts."}</p>
        <div className="mx-auto mb-7 grid max-w-sm grid-cols-2 gap-3">
          <div className="surface-raised rounded-xl p-4"><p className="m-0 text-2xl font-bold">{analytics.mastered}/{analytics.total}</p><p className="mb-0 mt-1 text-xs muted">Mastered</p></div>
          <div className="surface-raised rounded-xl p-4"><p className="m-0 text-2xl font-bold">{analytics.accuracy}%</p><p className="mb-0 mt-1 text-xs muted">Accuracy</p></div>
        </div>
        <button onClick={() => { resetStudyCategory(category.name, categoryQuestions.map((item) => item.id)); setCurrentId(categoryQuestions[0]?.id || null); setSelected(null); setSubmitted(null); }} className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-400">
          <FiRotateCcw className="mr-2 inline" aria-hidden="true" /> Reset category
        </button>
        <p className="mb-0 mt-3 text-xs subtle">Resetting clears mastery and answer analytics for this category.</p>
        <Link href="/study" className="ml-4 text-sm font-semibold text-violet-400 no-underline">All categories</Link>
      </motion.section>
    );
  }

  const progress = analytics.progress;
  const wrongExplanation = submitted && !submitted.isCorrect
    ? randomizedQuestion.wrongAnswerExplanations?.[submitted.selected] || "Review the explanation to understand the reasoning."
    : null;

  return (
    <div>
      <AnimatePresence>
        {achievement && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} role="status" aria-live="polite" className="surface fixed right-4 top-4 z-50 flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-300"><FiAward aria-hidden="true" /></span>
          <span><span className="block text-sm font-bold">{achievement}</span><span className="block text-xs muted">This question is mastered for the current study cycle.</span></span>
        </motion.div>}
      </AnimatePresence>
      <Link href="/study" className="mb-5 inline-flex items-center gap-2 text-sm muted no-underline hover:text-[var(--text)]"><FiArrowLeft aria-hidden="true" /> All categories</Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium muted"><span className="rounded-md px-2 py-1 text-violet-300" style={{ background: "var(--accent-soft)" }}>Day {question.day}</span><span>Question {Number(question.id.slice(1))}</span><span className="subtle">·</span><span>{category.name}</span></div>
        <div className="flex items-center gap-2 text-xs subtle"><FiTarget aria-hidden="true" /> {analytics.mastered} of {analytics.total} mastered</div>
      </div>
      <div className="mb-7">
        <div className="mb-2 flex justify-between text-xs muted"><span>Mastery progress</span><span>{progress}%</span></div>
        <div className="progress-track" role="progressbar" aria-label="Category mastery progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
      </div>
      <AnimatePresence mode="wait">
        <motion.section key={currentId} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.2 }} className="surface rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider subtle"><FiClock aria-hidden="true" /> Take a moment to think it through</div>
          <h1 ref={questionTitle} tabIndex={-1} className="mb-7 text-xl font-semibold leading-8 tracking-tight sm:text-2xl">{question.question}</h1>
          <AnswerOptions question={randomizedQuestion} selected={selected} onSelect={setSelected} submitted={submitted} />
          <AnimatePresence>
            {submitted && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-6 overflow-hidden" aria-live="polite">
                <div className="rounded-2xl p-5" style={{ background: submitted.isCorrect ? "color-mix(in srgb, var(--green) 10%, var(--surface))" : "color-mix(in srgb, var(--red) 9%, var(--surface))", border: `1px solid ${submitted.isCorrect ? "var(--green)" : "var(--red)"}` }}>
                  <p className="mb-2 flex items-center gap-2 text-sm font-bold" style={{ color: submitted.isCorrect ? "var(--green)" : "var(--red)" }}>
                    {submitted.isCorrect ? <FiCheckCircle aria-hidden="true" /> : <FiRotateCcw aria-hidden="true" />}
                    {submitted.isCorrect ? "Mastered this question!" : "Not quite — keep learning"}
                  </p>
                  {!submitted.isCorrect && <p className="mb-3 text-sm leading-6 muted">{wrongExplanation}</p>}
                  <p className="mb-0 text-sm leading-6">{question.explanation}</p>
                  {submitted.isCorrect && <p className="mb-0 mt-3 text-xs font-medium text-emerald-400">This question is mastered and won’t appear again until you reset this category.</p>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="m-0 text-xs subtle"><kbd className="rounded border px-1.5 py-1" style={{ borderColor: "var(--border)" }}>1–4</kbd> choose <span className="mx-1">·</span> <kbd className="rounded border px-1.5 py-1" style={{ borderColor: "var(--border)" }}>Enter</kbd> {submitted ? "continue" : "submit"}</p>
            {!submitted ? (
              <button onClick={submitAnswer} disabled={selected === null} className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40">Check answer <FiArrowRight className="ml-2 inline" aria-hidden="true" /></button>
            ) : (
              <button onClick={nextQuestion} className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400">Continue <FiArrowRight className="ml-2 inline" aria-hidden="true" /></button>
            )}
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
