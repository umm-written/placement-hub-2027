
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Code2,
  Lightbulb,
} from "lucide-react";

export default function PythonLessonView({
  lesson,
  lessonIndex,
  totalLessons,
  isCompleted,
  onBack,
  onPrevious,
  onNext,
  onToggleComplete,
}) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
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
            onClick={onPrevious}
            disabled={lessonIndex === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          <button
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              isCompleted
                ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                : "bg-emerald-600 text-white hover:bg-emerald-700"
            }`}
          >
            <Check size={16} />
            {isCompleted ? "Reopen lesson" : "Mark complete"}
          </button>

          <button
            onClick={onNext}
            disabled={lessonIndex === totalLessons - 1}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="text-center text-xs text-slate-400">
        Lesson {lessonIndex + 1} of {totalLessons}
      </div>
    </div>
  );
}
