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
} from "lucide-react";
import { percentageModule } from "../data/percentages";

const PROGRESS_KEY = "placement-hub-percentage-progress-v1";

export default function AptitudeModule({ onBack }) {
  const [activeTab, setActiveTab] = useState("learn");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedLessons));
  }, [completedLessons]);

  const lesson = percentageModule.lessons[lessonIndex];
  const completedCount = completedLessons.length;
  const answeredCount = Object.keys(checked).length;
  const correctCount = percentageModule.questions.filter(
    (question) => checked[question.id] && answers[question.id] === question.answer
  ).length;

  function markLessonComplete() {
    setCompletedLessons((current) =>
      current.includes(lesson.id) ? current : [...current, lesson.id]
    );
  }

  function resetPractice() {
    setAnswers({});
    setChecked({});
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to dashboard
      </button>

      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-600 p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Target size={14} />
              {percentageModule.subject.toUpperCase()}
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {percentageModule.title}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-violet-100 sm:text-base">
              {percentageModule.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-violet-100">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={14} /> {percentageModule.lessons.length} lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Target size={14} /> {percentageModule.questions.length} practice questions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 size={14} /> {percentageModule.estimatedTime}
              </span>
            </div>
          </div>
          <div className="min-w-36 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
            <p className="text-xs text-violet-100">Lesson progress</p>
            <p className="mt-1 text-3xl font-bold">
              {completedCount}/{percentageModule.lessons.length}
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{ width: `${(completedCount / percentageModule.lessons.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2">
        <button
          onClick={() => setActiveTab("learn")}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${activeTab === "learn" ? "bg-violet-600 text-white shadow-sm" : "text-slate-500 hover:bg-slate-50"}`}
        >
          Learn
        </button>
        <button
          onClick={() => setActiveTab("practice")}
          className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${activeTab === "practice" ? "bg-violet-600 text-white shadow-sm" : "text-slate-500 hover:bg-slate-50"}`}
        >
          Practice questions
        </button>
        <span className="ml-auto hidden px-3 text-xs text-slate-400 sm:block">
          TCS NQT Foundation-oriented practice
        </span>
      </div>

      {activeTab === "learn" ? (
        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3">
            <p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Lesson contents
            </p>
            <div className="space-y-1">
              {percentageModule.lessons.map((item, index) => {
                const isDone = completedLessons.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => setLessonIndex(index)}
                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition ${lessonIndex === index ? "bg-violet-50 text-violet-800" : "text-slate-600 hover:bg-slate-50"}`}
                  >
                    {isDone ? (
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-500" />
                    ) : (
                      <Circle size={17} className="mt-0.5 shrink-0 text-slate-300" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{item.title}</span>
                      <span className="mt-1 block text-xs text-slate-400">{item.duration}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                Lesson {lessonIndex + 1} of {percentageModule.lessons.length}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Clock3 size={13} /> {lesson.duration}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
              {lesson.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {lesson.content}
            </p>

            <div className="mt-6 rounded-2xl border border-violet-100 bg-violet-50/70 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-700">Key formula</p>
              <p className="mt-2 text-base font-semibold leading-7 text-violet-950">{lesson.formula}</p>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-2 text-slate-800">
                <BookOpen size={17} className="text-violet-600" />
                <h3 className="font-bold">Worked example</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{lesson.example}</p>
            </div>

            <div className="mt-5 flex gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <Lightbulb size={19} className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <p className="text-sm font-bold text-amber-900">Quick tip</p>
                <p className="mt-1 text-sm leading-6 text-amber-900/80">{lesson.tip}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button
                onClick={() => setLessonIndex((index) => Math.max(0, index - 1))}
                disabled={lessonIndex === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={16} /> Previous
              </button>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={markLessonComplete}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <Check size={16} />
                  {completedLessons.includes(lesson.id) ? "Completed" : "Mark complete"}
                </button>
                <button
                  onClick={() => setLessonIndex((index) => Math.min(percentageModule.lessons.length - 1, index + 1))}
                  disabled={lessonIndex === percentageModule.lessons.length - 1}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </article>
        </div>
      ) : (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Percentage practice</h2>
              <p className="mt-1 text-sm text-slate-500">Choose an answer, check it, and read the explanation.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xl font-bold text-slate-900">{correctCount}/{answeredCount}</p>
                <p className="text-xs text-slate-400">Correct / checked</p>
              </div>
              <button
                onClick={resetPractice}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>
          </div>

          <div className="grid gap-4">
            {percentageModule.questions.map((question, index) => {
              const hasChecked = Boolean(checked[question.id]);
              const isCorrect = answers[question.id] === question.answer;
              return (
                <article key={question.id} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Question {index + 1}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${question.level === "Foundation" ? "bg-sky-50 text-sky-700" : "bg-violet-50 text-violet-700"}`}>
                      {question.level}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold leading-7 text-slate-900">{question.question}</h3>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[question.id] === optionIndex;
                      const correctOption = hasChecked && optionIndex === question.answer;
                      const wrongSelected = hasChecked && selected && !isCorrect;
                      return (
                        <button
                          key={option}
                          disabled={hasChecked}
                          onClick={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                          className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${correctOption ? "border-emerald-300 bg-emerald-50 text-emerald-800" : wrongSelected ? "border-rose-300 bg-rose-50 text-rose-800" : selected ? "border-violet-300 bg-violet-50 text-violet-800" : "border-slate-200 text-slate-600 hover:border-violet-200 hover:bg-violet-50/40"} disabled:cursor-default`}
                        >
                          <span className="mr-2 text-xs text-slate-400">{String.fromCharCode(65 + optionIndex)}.</span>
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {hasChecked ? (
                    <div className={`mt-4 rounded-xl p-4 ${isCorrect ? "bg-emerald-50" : "bg-rose-50"}`}>
                      <p className={`text-sm font-bold ${isCorrect ? "text-emerald-800" : "text-rose-800"}`}>
                        {isCorrect ? "Correct answer!" : `Not quite. Correct answer: ${question.options[question.answer]}`}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{question.explanation}</p>
                    </div>
                  ) : (
                    <div className="mt-4">
                      <button
                        disabled={answers[question.id] === undefined}
                        onClick={() => setChecked((current) => ({ ...current, [question.id]: true }))}
                        className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        Check answer
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
