"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { questions } from "@/data/questions";
import { updateStudyQueue } from "@/lib/spaced-repetition";

const STORAGE_KEY = "interviewprep-pro-progress-v1";
const ProgressContext = createContext(null);

const initialState = {
  questionStats: {},
  studyQueue: [],
  studyCategory: null,
  interviewHistory: [],
  theme: "dark",
  hydrated: false,
};

function normalizeState(saved) {
  if (!saved || typeof saved !== "object") return { ...initialState, hydrated: true };
  const savedStats = saved.questionStats && typeof saved.questionStats === "object" ? saved.questionStats : {};
  const questionStats = Object.fromEntries(
    Object.entries(savedStats)
      .filter(([, stats]) => stats && typeof stats === "object")
      .map(([id, stats]) => [id, {
        ...stats,
        mastered: Boolean(stats.mastered || stats.correctStreak > 0),
      }]),
  );
  return {
    ...initialState,
    ...saved,
    questionStats,
    studyQueue: Array.isArray(saved.studyQueue) ? saved.studyQueue.filter((id) => questions.some((question) => question.id === id) && !questionStats[id]?.mastered) : [],
    interviewHistory: Array.isArray(saved.interviewHistory) ? saved.interviewHistory : [],
    theme: saved.theme === "light" ? "light" : "dark",
    hydrated: true,
  };
}

export function ProgressProvider({ children }) {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      setState(normalizeState(saved ? JSON.parse(saved) : null));
    } catch (error) {
      console.error("Could not restore saved interview preparation progress.", error);
      setState({ ...initialState, hydrated: true });
    }
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    document.documentElement.dataset.theme = state.theme;
    try {
      const { hydrated, ...persisted } = state;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch (error) {
      console.error("Could not save interview preparation progress.", error);
    }
  }, [state]);

  const startStudy = useCallback((category, ids) => {
    setState((previous) => ({
      ...previous,
      studyCategory: category,
      studyQueue: ids.filter((id) => !previous.questionStats[id]?.mastered),
    }));
  }, []);

  const resetStudyCategory = useCallback((category, ids) => {
    setState((previous) => {
      const questionStats = { ...previous.questionStats };
      for (const id of ids) delete questionStats[id];
      return { ...previous, questionStats, studyCategory: category, studyQueue: ids };
    });
  }, []);

  const recordStudyAnswer = useCallback((questionId, isCorrect, elapsedMs) => {
    setState((previous) => {
      const old = previous.questionStats[questionId] || {};
      return {
        ...previous,
        questionStats: {
          ...previous.questionStats,
          [questionId]: {
            ...old,
            attempts: (old.attempts || 0) + 1,
            correctCount: (old.correctCount || 0) + (isCorrect ? 1 : 0),
            incorrectCount: (old.incorrectCount || 0) + (isCorrect ? 0 : 1),
            totalTimeMs: (old.totalTimeMs || 0) + elapsedMs,
            mastered: isCorrect || Boolean(old.mastered),
          },
        },
        studyQueue: updateStudyQueue(previous.studyQueue, questionId, isCorrect),
      };
    });
  }, []);

  const recordInterviewAnswer = useCallback((questionId, isCorrect, elapsedMs) => {
    setState((previous) => {
      const old = previous.questionStats[questionId] || {};
      return {
        ...previous,
        questionStats: {
          ...previous.questionStats,
          [questionId]: {
            ...old,
            attempts: (old.attempts || 0) + 1,
            correctCount: (old.correctCount || 0) + (isCorrect ? 1 : 0),
            incorrectCount: (old.incorrectCount || 0) + (isCorrect ? 0 : 1),
            totalTimeMs: (old.totalTimeMs || 0) + elapsedMs,
          },
        },
      };
    });
  }, []);

  const saveInterviewResult = useCallback((result) => {
    setState((previous) => ({
      ...previous,
      interviewHistory: [{ ...result, completedAt: new Date().toISOString() }, ...previous.interviewHistory].slice(0, 20),
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((previous) => ({ ...previous, theme: previous.theme === "dark" ? "light" : "dark" }));
  }, []);

  const value = useMemo(() => ({
    state, startStudy, resetStudyCategory, recordStudyAnswer, recordInterviewAnswer, saveInterviewResult, toggleTheme,
  }), [state, startStudy, resetStudyCategory, recordStudyAnswer, recordInterviewAnswer, saveInterviewResult, toggleTheme]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used within a ProgressProvider.");
  return context;
}
