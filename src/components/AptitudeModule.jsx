
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Lightbulb,
  RotateCcw,
  Target,
  Trophy,
} from "lucide-react";

import { percentageModule } from "../data/percentages";
import { profitLossModule } from "../data/profitLoss";
import { simpleInterestModule } from "../data/simpleInterest";
import { ratioProportionModule } from "../data/ratioProportion";
import { timeWorkModule } from "../data/timeWork";
import { timeSpeedDistanceModule } from "../data/timeSpeedDistance";
import { averagesModule } from "../data/averages";
import { mixturesAlligationModule } from "../data/mixturesAlligation";
import { pipesCisternsModule } from "../data/pipesCisterns";
import { trainsModule } from "../data/trains";
import { boatsStreamsModule } from "../data/boatsStreams";
import { numberSystemModule } from "../data/numberSystem";
import { hcfLcmModule } from "../data/hcfLcm";
import { basicAlgebraModule } from "../data/basicAlgebra";
import { agesModule } from "../data/ages";
import { permutationCombinationModule } from "../data/permutationCombination";
import { probabilityModule } from "../data/probability";
import { partnershipModule } from "../data/partnership";

const PROGRESS_KEY = "placement-hub-aptitude-progress-v1";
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
  const [activeChapter, setActiveChapter] = useState(null);
  const [activeTab, setActiveTab] = useState("learn");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [level, setLevel] = useState("All");
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [completedByChapter, setCompletedByChapter] = useState(loadProgress);

  const [timedMode, setTimedMode] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const [testSeconds, setTestSeconds] = useState(15 * 60);
  const [testFinished, setTestFinished] = useState(false);

  const activeModule =
    CHAPTERS.find((chapter) => chapter.id === activeChapter)?.module;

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

  const testQuestions =
    activeModule?.questions.filter(
      (question) => question.level !== "Foundation"
    ) || [];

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
    setTestStarted(true);
    setTimedMode(true);
    setActiveTab("practice");
  }

  function checkQuestion(questionId) {
    setChecked((current) => ({
      ...current,
      [questionId]: true,
    }));
  }

  function renderQuestion(question, index, showLevel = true) {
    const hasChecked = Boolean(checked[question.id]);
    const isCorrect = answers[question.id] === question.answer;

    return (
      <article
        key={question.id}
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Question {index + 1}
          </span>

          <div className="flex items-center gap-2">
            {showLevel && (
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                {question.level}
              </span>
            )}

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
              {question.topic}
            </span>
          </div>
        </div>

        <h3 className="mt-3 text-base font-semibold leading-7 text-slate-900">
          {question.question}
        </h3>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => {
            const selected = answers[question.id] === optionIndex;
            const correctOption =
              hasChecked && optionIndex === question.answer;
            const wrongSelected =
              hasChecked && selected && !isCorrect;

            return (
              <button
                key={`${question.id}-${optionIndex}`}
                disabled={hasChecked || (testStarted && testFinished)}
                onClick={() =>
                  setAnswers((current) => ({
                    ...current,
                    [question.id]: optionIndex,
                  }))
                }
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                  correctOption
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : wrongSelected
                      ? "border-rose-300 bg-rose-50 text-rose-800"
                      : selected
                        ? "border-violet-300 bg-violet-50 text-violet-800"
                        : "border-slate-200 text-slate-600 hover:border-violet-200 hover:bg-violet-50/40"
                } disabled:cursor-default`}
              >
                <span className="mr-2 text-xs text-slate-400">
                  {String.fromCharCode(65 + optionIndex)}.
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {hasChecked ? (
          <div
            className={`mt-4 rounded-xl p-4 ${
              isCorrect ? "bg-emerald-50" : "bg-rose-50"
            }`}
          >
            <p
              className={`text-sm font-bold ${
                isCorrect ? "text-emerald-800" : "text-rose-800"
              }`}
            >
              {isCorrect
                ? "Correct answer!"
                : `Correct answer: ${question.options[question.answer]}`}
            </p>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              {question.explanation}
            </p>
          </div>
        ) : (
          <div className="mt-4">
            {!testStarted && (
              <button
                disabled={answers[question.id] === undefined}
                onClick={() => checkQuestion(question.id)}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Check answer
              </button>
            )}
          </div>
        )}
      </article>
    );
  }

  // Chapter selection screen
  if (!activeChapter) {
    return (
      <div className="space-y-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </button>

        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
            <Target size={17} />
            QUANTITATIVE APTITUDE
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Choose a chapter
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Select a topic to start learning, practise questions and take
            timed tests.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {CHAPTERS.map((chapter) => {
            const completed =
              completedByChapter[chapter.id]?.length || 0;

            return (
              <button
                key={chapter.id}
                onClick={() => selectChapter(chapter.id)}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:border-violet-300 hover:bg-violet-50/30"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <BookOpen size={22} />
                  </div>

                  <ArrowRight
                    size={19}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-violet-600"
                  />
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900">
                  {chapter.title}
                </h2>

                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                  {chapter.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-400">
                  <span>{chapter.module.lessons.length} lessons</span>
                  <span>·</span>
                  <span>{chapter.module.questions.length} questions</span>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex justify-between text-xs text-slate-400">
                    <span>Lesson progress</span>
                    <span>
                      {completed}/{chapter.module.lessons.length}
                    </span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-violet-600 transition-all"
                      style={{
                        width: `${
                          (completed / chapter.module.lessons.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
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
                  width: `${
                    (completedCount / activeModule.lessons.length) * 100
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
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            activeTab === "learn"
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
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
            activeTab === "practice" && !timedMode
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
        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3">
            <p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Lesson contents
            </p>

            <div className="space-y-1">
              {activeModule.lessons.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setLessonIndex(index)}
                  className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition ${
                    lessonIndex === index
                      ? "bg-violet-50 text-violet-800"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {completedLessons.includes(item.id) ? (
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />
                  ) : (
                    <Circle
                      size={17}
                      className="mt-0.5 shrink-0 text-slate-300"
                    />
                  )}

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">
                      {item.title}
                    </span>

                    <span className="mt-1 block text-xs text-slate-400">
                      {item.duration}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                Lesson {lessonIndex + 1} of {activeModule.lessons.length}
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Clock3 size={13} />
                {lesson.duration}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              {lesson.title}
            </h2>

            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
              {lesson.content}
            </p>

            <div className="mt-6 rounded-2xl border border-violet-100 bg-violet-50/70 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                Key formula
              </p>

              <p className="mt-2 text-base font-semibold leading-7 text-violet-950">
                {lesson.formula}
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-2 text-slate-800">
                <BookOpen size={17} className="text-violet-600" />
                <h3 className="font-bold">Worked example</h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {lesson.example}
              </p>
            </div>

            <div className="mt-5 flex gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <Lightbulb
                size={19}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <div>
                <p className="text-sm font-bold text-amber-900">Quick tip</p>
                <p className="mt-1 text-sm leading-6 text-amber-900/80">
                  {lesson.tip}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button
                onClick={() =>
                  setLessonIndex((index) => Math.max(0, index - 1))
                }
                disabled={lessonIndex === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={16} />
                Previous
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={markLessonComplete}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <Check size={16} />
                  {completedLessons.includes(lesson.id)
                    ? "Completed"
                    : "Mark complete"}
                </button>

                <button
                  onClick={() =>
                    setLessonIndex((index) =>
                      Math.min(activeModule.lessons.length - 1, index + 1)
                    )
                  }
                  disabled={lessonIndex === activeModule.lessons.length - 1}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </article>
        </div>
      ) : timedMode ? (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Timed mixed test
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Mixed TCS NQT-style questions. Choose your answers, then
                submit to review.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xl font-bold tabular-nums text-slate-900">
                  {formatTime(testSeconds)}
                </p>
                <p className="text-xs text-slate-400">Time remaining</p>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold text-slate-900">
                  {testAnswered}/{testQuestions.length}
                </p>
                <p className="text-xs text-slate-400">Attempted</p>
              </div>
            </div>
          </div>

          {testFinished && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-2 font-bold text-emerald-900">
                <Trophy size={18} />
                Test submitted
              </div>

              <p className="mt-1 text-sm text-emerald-800">
                Score: {testCorrect}/{testQuestions.length}. Review each
                explanation below.
              </p>
            </div>
          )}

          {!testFinished && (
            <button
              onClick={() => {
                setChecked((current) => ({
                  ...current,
                  ...Object.fromEntries(
                    testQuestions.map((question) => [question.id, true])
                  ),
                }));
                setTestFinished(true);
              }}
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Submit test
            </button>
          )}

          <div className="grid gap-4">
            {testQuestions.map((question, index) =>
              renderQuestion(question, index, true)
            )}
          </div>

          {testFinished && (
            <button
              onClick={resetPractice}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw size={15} />
              Start another test
            </button>
          )}
        </section>
      ) : (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {activeModule.title} practice
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Work through each level and check your reasoning.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xl font-bold text-slate-900">
                  {correctCount}/{answeredCount}
                </p>
                <p className="text-xs text-slate-400">Correct / checked</p>
              </div>

              <button
                onClick={resetPractice}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {LEVELS.map((item) => (
              <button
                key={item}
                onClick={() => setLevel(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  level === item
                    ? "bg-violet-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-400">
            Showing {visibleQuestions.length} questions. The Advanced set
            combines multiple concepts and requires more steps.
          </p>

          <div className="grid gap-4">
            {visibleQuestions.map((question, index) =>
              renderQuestion(question, index)
            )}
          </div>
        </section>
      )}
    </div>
  );
}
