
import { useEffect, useRef, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  Target,
} from "lucide-react";


import { percentageModule } from "../../data/aptitude/percentages";
import { profitLossModule } from "../../data/aptitude/profitLoss";
import { simpleInterestModule } from "../../data/aptitude/simpleInterest";
import { ratioProportionModule } from "../../data/aptitude/ratioProportion";
import { timeWorkModule } from "../../data/aptitude/timeWork";
import { timeSpeedDistanceModule } from "../../data/aptitude/timeSpeedDistance";
import { averagesModule } from "../../data/aptitude/averages";
import { mixturesAlligationModule } from "../../data/aptitude/mixturesAlligation";
import { pipesCisternsModule } from "../../data/aptitude/pipesCisterns";
import { trainsModule } from "../../data/aptitude/trains";
import { boatsStreamsModule } from "../../data/aptitude/boatsStreams";
import { numberSystemModule } from "../../data/aptitude/numberSystem";
import { hcfLcmModule } from "../../data/aptitude/hcfLcm";
import { basicAlgebraModule } from "../../data/aptitude/basicAlgebra";
import { agesModule } from "../../data/aptitude/ages";
import { permutationCombinationModule } from "../../data/aptitude/permutationCombination";
import { probabilityModule } from "../../data/aptitude/probability";
import { partnershipModule } from "../../data/aptitude/partnership";

import AptitudeLessonView from "./AptitudeLessonView";
import AptitudeTimedTest from "./AptitudeTimedTest";
import AptitudePracticeView from "./AptitudePracticeView";
import AptitudeChapterList from "./AptitudeChapterList";
import AptitudeAttemptHistory from "./AptitudeAttemptHistory";

const PROGRESS_KEY = "placement-hub-aptitude-progress-v1";
const ATTEMPTS_KEY = "placement-hub-aptitude-attempts-v1";
const ACTIVE_CHAPTER_KEY = "placement-hub-aptitude-active-chapter-v1";

function loadAttempts() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(ATTEMPTS_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
const LEVELS = ["All", "Foundation", "TCS NQT", "Advanced"];

const CHAPTERS = [
  {
    id: "percentages",
    title: "Percentages",
    description:
      "Master percentage fundamentals, comparisons, applications and advanced problems.",
    module: percentageModule,
  },
  {
    id: "profit-loss",
    title: "Profit & Loss",
    description:
      "Learn cost price, selling price, profit, loss and multi-step problems.",
    module: profitLossModule,
  },
  {
    id: "simple-interest",
    title: "Simple Interest & Compound Interest",
    description:
      "Master simple interest, compound interest, compounding frequency and financial applications.",
    module: simpleInterestModule,
  },
  {
    id: "ratio-proportion",
    title: "Ratio & Proportion",
    description:
      "Build confidence with ratios, proportions, variation, partnership and multi-step TCS NQT-style problems.",
    module: ratioProportionModule,
  },
  {
    id: "time-work",
    title: "Time & Work",
    description:
      "Master work rates, combined efficiency, workers and days, wages, alternate-day work and pipes and cisterns.",
    module: timeWorkModule,
  },
  {
    id: "time-speed-distance",
    title: "Time, Speed & Distance",
    description:
      "Master speed calculations, average speed, relative motion, trains, boats, streams and circular tracks.",
    module: timeSpeedDistanceModule,
  },
  {
    id: "averages",
    title: "Averages",
    description:
      "Master arithmetic mean, combined averages, missing values, replacement, weighted averages and age-based problems.",
    module: averagesModule,
  },
  {
    id: "mixtures-alligation",
    title: "Mixtures & Alligation",
    description:
      "Master mixture ratios, concentrations, alligation, dilution, replacement and weighted price problems.",
    module: mixturesAlligationModule,
  },
  {
    id: "pipes-cisterns",
    title: "Pipes & Cisterns",
    description:
      "Master inlet and outlet rates, combined pipes, leaks, alternate operation and multi-stage tank problems.",
    module: pipesCisternsModule,
  },
  {
    id: "trains",
    title: "Trains",
    description:
      "Master train speed, pole and platform crossings, relative motion and two-train problems.",
    module: trainsModule,
  },
  {
    id: "boats-streams",
    title: "Boats & Streams",
    description:
      "Master upstream and downstream speed, boat and stream calculations, floating objects and round-trip problems.",
    module: boatsStreamsModule,
  },
  {
    id: "number-system",
    title: "Number System",
    description:
      "Master number types, divisibility, factors, remainders, unit digits and prime factorisation.",
    module: numberSystemModule,
  },
  {
    id: "hcf-lcm",
    title: "HCF & LCM",
    description:
      "Master HCF, LCM, prime factorisation, divisibility and application-based problems.",
    module: hcfLcmModule,
  },
  {
    id: "basic-algebra",
    title: "Basic Algebra",
    description:
      "Master algebraic expressions, equations, identities, factorisation, exponents and applications.",
    module: basicAlgebraModule,
  },
  {
    id: "ages",
    title: "Ages",
    description:
      "Solve present, past and future age problems using ratios, averages and equations.",
    module: agesModule,
  },
  {
    id: "permutation-combination",
    title: "Permutation & Combination",
    description:
      "Master counting principles, arrangements, selections, circular permutations and restricted counting.",
    module: permutationCombinationModule,
  },
  {
    id: "probability",
    title: "Probability",
    description:
      "Master probability rules, sample spaces, dice, coins, cards and conditional events.",
    module: probabilityModule,
  },
  {
    id: "partnership",
    title: "Partnership",
    description:
      "Solve investment, capital-time, profit-sharing and changing-partner problems.",
    module: partnershipModule,
  },
];

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");

    // Preserve progress from the original Percentages module.
    if (Array.isArray(saved)) {
      return { percentages: saved };
    }

    return saved;
  } catch {
    return {};
  }
}

export default function AptitudeModule({ onBack }) {
  const [activeChapter, setActiveChapter] = useState(() => {
    const saved = localStorage.getItem(ACTIVE_CHAPTER_KEY);

    return CHAPTERS.some((chapter) => chapter.id === saved)
      ? saved
      : null;
  });
  const [activeTab, setActiveTab] = useState("learn");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [level, setLevel] = useState("All");
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [completedByChapter, setCompletedByChapter] = useState(loadProgress);

  const [attemptHistory, setAttemptHistory] = useState(loadAttempts);
  const [timedMode, setTimedMode] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const [testSeconds, setTestSeconds] = useState(15 * 60);
  const [testFinished, setTestFinished] = useState(false);
  const attemptRecordedRef = useRef(false);

  const activeModule =
    CHAPTERS.find((chapter) => chapter.id === activeChapter)?.module;

  const testQuestions = useMemo(
    () =>
      activeModule?.questions.filter(
        (question) => question.level !== "Foundation"
      ) || [],
    [activeModule]
  );

  const completedLessons = activeChapter
    ? completedByChapter[activeChapter] || []
    : [];

  useEffect(() => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify(completedByChapter)
    );
  }, [completedByChapter]);

  useEffect(() => {
    localStorage.setItem(
      ATTEMPTS_KEY,
      JSON.stringify(attemptHistory)
    );
  }, [attemptHistory]);

  useEffect(() => {
    if (activeChapter) {
      localStorage.setItem(ACTIVE_CHAPTER_KEY, activeChapter);
    } else {
      localStorage.removeItem(ACTIVE_CHAPTER_KEY);
    }
  }, [activeChapter]);

  useEffect(() => {
    if (!testStarted || testFinished || testSeconds <= 0) return;

    const timer = window.setTimeout(() => {
      if (testSeconds <= 1) {
        setTestSeconds(0);
        setTestFinished(true);
      } else {
        setTestSeconds((value) => value - 1);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [testStarted, testFinished, testSeconds]);

  useEffect(() => {
    if (
      !testFinished ||
      !testStarted ||
      attemptRecordedRef.current
    ) {
      return;
    }

    attemptRecordedRef.current = true;

    const totalQuestions = testQuestions.length;
    const correct = testQuestions.filter(
      question => answers[question.id] === question.answer
    ).length;

    const attempted = testQuestions.filter(
      question => answers[question.id] !== undefined
    ).length;

    const attempt = {
      id: crypto.randomUUID(),
      chapterId: activeChapter,
      chapterTitle: activeModule.title,
      attemptedAt: new Date().toISOString(),
      score: correct,
      totalQuestions,
      attemptedQuestions: attempted,
      accuracy: totalQuestions
        ? Math.round((correct / totalQuestions) * 100)
        : 0,
    };

    setAttemptHistory(current => [
      attempt,
      ...current,
    ].slice(0, 50));
  }, [
    testFinished,
    testStarted,
    testQuestions,
    answers,
    activeChapter,
    activeModule,
  ]);

  const lesson = activeModule?.lessons[lessonIndex];

  const visibleQuestions = activeModule
    ? activeModule.questions.filter(
      (question) => level === "All" || question.level === level
    )
    : [];

  const answeredCount = Object.keys(checked).filter((id) =>
    visibleQuestions.some((question) => question.id === id)
  ).length;

  const correctCount = visibleQuestions.filter(
    (question) =>
      checked[question.id] &&
      answers[question.id] === question.answer
  ).length;

  const completedCount = completedLessons.length;

  const testAnswered = testQuestions.filter(
    (question) => answers[question.id] !== undefined
  ).length;

  const testCorrect = testQuestions.filter(
    (question) => answers[question.id] === question.answer
  ).length;

  function selectChapter(chapterId) {
    setActiveChapter(chapterId);
    setActiveTab("learn");
    setLessonIndex(0);
    setLevel("All");
    setAnswers({});
    setChecked({});
    setTimedMode(false);
    setTestStarted(false);
    setTestFinished(false);
    setTestSeconds(15 * 60);
  }

  function backToChapters() {
    setActiveChapter(null);
    setActiveTab("learn");
    setAnswers({});
    setChecked({});
    setTimedMode(false);
    setTestStarted(false);
    setTestFinished(false);
    setTestSeconds(15 * 60);
  }

  function markLessonComplete() {
    if (!lesson || !activeChapter) return;

    setCompletedByChapter((current) => {
      const existing = current[activeChapter] || [];

      if (existing.includes(lesson.id)) return current;

      return {
        ...current,
        [activeChapter]: [...existing, lesson.id],
      };
    });
  }

  function resetPractice() {
    setAnswers({});
    setChecked({});
    setTestStarted(false);
    setTestFinished(false);
    setTestSeconds(15 * 60);
  }

  function startTimedTest() {
    setAnswers({});
    setChecked({});
    setTestSeconds(15 * 60);
    setTestFinished(false);
    setTestStarted(false);
    setTimedMode(true);
    setActiveTab("practice");
    attemptRecordedRef.current = false;
  }

  function checkQuestion(questionId) {
    setChecked((current) => ({
      ...current,
      [questionId]: true,
    }));
  }

  // Chapter selection screen
  if (!activeChapter) {
    return (
      <AptitudeChapterList
        chapters={CHAPTERS}
        completedByChapter={completedByChapter}
        onBack={onBack}
        onSelectChapter={selectChapter}
      />
    );
  }

  // Selected chapter screen
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4">
        <button
          onClick={backToChapters}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to chapters
        </button>

        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          Back to dashboard
        </button>
      </div>

      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-600 p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Target size={14} />
              {activeModule.subject.toUpperCase()}
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {activeModule.title}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-violet-100 sm:text-base">
              {activeModule.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-violet-100">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={14} />
                {activeModule.lessons.length} lessons
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Target size={14} />
                {activeModule.questions.length} questions
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Clock3 size={14} />
                {activeModule.estimatedTime}
              </span>
            </div>
          </div>

          <div className="min-w-36 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
            <p className="text-xs text-violet-100">Lesson progress</p>

            <p className="mt-1 text-3xl font-bold">
              {completedCount}/{activeModule.lessons.length}
            </p>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{
                  width: `${(completedCount / activeModule.lessons.length) * 100
                    }%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2">
        <button
          onClick={() => setActiveTab("learn")}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${activeTab === "learn"
              ? "bg-violet-600 text-white shadow-sm"
              : "text-slate-500 hover:bg-slate-50"
            }`}
        >
          Learn
        </button>

        <button
          onClick={() => {
            setActiveTab("practice");
            setTimedMode(false);
            setTestStarted(false);
            setTestFinished(false);
          }}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${activeTab === "practice" && !timedMode
              ? "bg-violet-600 text-white shadow-sm"
              : "text-slate-500 hover:bg-slate-50"
            }`}
        >
          Practice
        </button>

        <button
          onClick={startTimedTest}
          className="rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Timed mixed test
        </button>

        <span className="ml-auto hidden px-3 text-xs text-slate-400 sm:block">
          TCS NQT preparation
        </span>
      </div>

      {activeTab === "learn" ? (
        <AptitudeLessonView
          activeModule={activeModule}
          lesson={lesson}
          lessonIndex={lessonIndex}
          completedLessons={completedLessons}
          onSelectLesson={setLessonIndex}
          onPrevious={() =>
            setLessonIndex((index) => Math.max(0, index - 1))
          }
          onNext={() =>
            setLessonIndex((index) =>
              Math.min(activeModule.lessons.length - 1, index + 1)
            )
          }
          onMarkComplete={markLessonComplete}
        />
      ) : timedMode ? (
        <AptitudeTimedTest
          testQuestions={testQuestions}
          timeRemaining={formatTime(testSeconds)}
          testAnswered={testAnswered}
          testCorrect={testCorrect}
          testFinished={testFinished}
          testStarted={testStarted}
          onStartTest={() => setTestStarted(true)}
          answers={answers}
          checked={checked}
          onSelectAnswer={(questionId, optionIndex) =>
            setAnswers((current) => ({
              ...current,
              [questionId]: optionIndex,
            }))
          }
          onCheckAnswer={checkQuestion}
          onSubmit={() => {
            setChecked((current) => ({
              ...current,
              ...Object.fromEntries(
                testQuestions.map((question) => [question.id, true])
              ),
            }));
            setTestFinished(true);
          }}
          onRestart={resetPractice}
        />
      ) : (
        <AptitudePracticeView
          activeModule={activeModule}
          correctCount={correctCount}
          answeredCount={answeredCount}
          onReset={resetPractice}
          levels={LEVELS}
          level={level}
          onSelectLevel={setLevel}
          visibleQuestions={visibleQuestions}
          answers={answers}
          checked={checked}
          onSelectAnswer={(questionId, optionIndex) =>
            setAnswers((current) => ({
              ...current,
              [questionId]: optionIndex,
            }))
          }
          onCheckAnswer={checkQuestion}
        />
      )}

      <AptitudeAttemptHistory
        attempts={attemptHistory}
        chapterId={activeChapter}
      />
    </div>
  );
}