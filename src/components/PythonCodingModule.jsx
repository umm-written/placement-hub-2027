
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  Lightbulb,
  Target,
  Trophy,
} from "lucide-react";

import { pythonLessons } from "../data/pythonLessons";

const PROGRESS_KEY = "placement-hub-python-progress-v1";

function loadProgress() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(PROGRESS_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function PythonCodingModule({ onBack }) {
  const [completedLessons, setCompletedLessons] =
    useState(loadProgress);

  const [activeLesson, setActiveLesson] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify(completedLessons)
    );
  }, [completedLessons]);

  const completedCount = completedLessons.length;

  const progress = Math.round(
    (completedCount / pythonLessons.length) * 100
  );

  const lesson = pythonLessons.find(
    (item) => item.id === activeLesson
  );

  const lessonIndex = pythonLessons.findIndex(
    (item) => item.id === activeLesson
  );

  function toggleLessonComplete(lessonId) {
    setCompletedLessons((current) => {
      if (current.includes(lessonId)) {
        return current.filter((id) => id !== lessonId);
      }

      return [...current, lessonId];
    });
  }

  function openLesson(lessonId) {
    setActiveLesson(lessonId);
  }

  function goToNextLesson() {
    if (lessonIndex < pythonLessons.length - 1) {
      setActiveLesson(
        pythonLessons[lessonIndex + 1].id
      );
    }
  }

  function goToPreviousLesson() {
    if (lessonIndex > 0) {
      setActiveLesson(
        pythonLessons[lessonIndex - 1].id
      );
    }
  }

  if (lesson) {
    const isCompleted = completedLessons.includes(
      lesson.id
    );

    return (
      <div className="space-y-6">
        <button
          onClick={() => setActiveLesson(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to Python lessons
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
              PYTHON FUNDAMENTALS · LESSON {lessonIndex + 1}
            </span>

            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Clock3 size={14} />
              {lesson.duration}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            {lesson.title}
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            {lesson.content}
          </p>

          <div className="mt-7">
            <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-900">
              <Code2 size={18} className="text-violet-600" />
              Syntax and example
            </h3>

            <pre className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-7 text-emerald-300">
              <code>{lesson.syntax}</code>
            </pre>
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <h3 className="font-semibold text-blue-900">
              Understanding the example
            </h3>

            <p className="mt-2 text-sm leading-6 text-blue-800">
              {lesson.example}
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-4">
            <h3 className="flex items-center gap-2 font-semibold text-amber-900">
              <Lightbulb size={17} />
              Learning tip
            </h3>

            <p className="mt-2 text-sm leading-6 text-amber-800">
              {lesson.tip}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              onClick={goToPreviousLesson}
              disabled={lessonIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={16} />
              Previous
            </button>

            <button
              onClick={() =>
                toggleLessonComplete(lesson.id)
              }
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                isCompleted
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
              }`}
            >
              <Check size={16} />
              {isCompleted
                ? "Completed"
                : "Mark complete"}
            </button>

            <button
              onClick={goToNextLesson}
              disabled={
                lessonIndex === pythonLessons.length - 1
              }
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-slate-400">
          Lesson {lessonIndex + 1} of {pythonLessons.length}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to dashboard
      </button>

      <div>
        <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
          <Code2 size={17} />
          PYTHON & CODING
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Learn Python
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Start with the fundamentals and gradually build
          the programming skills needed for DSA.
        </p>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <Target size={14} />
              YOUR LEARNING JOURNEY
            </div>

            <h2 className="text-2xl font-bold">
              Python Fundamentals
            </h2>

            <p className="mt-2 text-sm text-violet-100">
              {completedCount} of {pythonLessons.length} lessons completed
            </p>
          </div>

          <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <Trophy size={22} />
            <span className="mt-1 text-lg font-bold">
              {progress}%
            </span>
          </div>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Your lessons
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Complete each lesson at your own pace.
          </p>
        </div>

        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
          {pythonLessons.length} lessons
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {pythonLessons.map((item, index) => {
          const isCompleted = completedLessons.includes(
            item.id
          );

          return (
            <button
              key={item.id}
              onClick={() => openLesson(item.id)}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <BookOpen size={21} />
                </div>

                {isCompleted ? (
                  <CheckCircle2
                    size={21}
                    className="text-emerald-500"
                  />
                ) : (
                  <Circle
                    size={21}
                    className="text-slate-300"
                  />
                )}
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                LESSON {index + 1}
              </p>

              <h3 className="mt-1 font-bold text-slate-900">
                {item.title}
              </h3>

              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock3 size={13} />
                  {item.duration}
                </span>

                <span className="text-xs font-semibold text-violet-600">
                  {isCompleted ? "Review lesson" : "Start lesson"}
                  <ArrowRight
                    size={13}
                    className="ml-1 inline"
                  />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {completedCount === pythonLessons.length && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="flex items-center gap-2 font-bold text-emerald-800">
            <CheckCircle2 size={20} />
            Python fundamentals completed!
          </div>

          <p className="mt-2 text-sm text-emerald-700">
            You've completed the introductory learning path.
            You're ready to move towards DSA.
          </p>
        </div>
      )}
    </div>
  );
}
