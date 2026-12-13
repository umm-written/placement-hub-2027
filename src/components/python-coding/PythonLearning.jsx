
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  Target,
  Trophy,
} from "lucide-react";

export default function PythonLearning({
  pythonLessons,
  completedLessons,
  completedCount,
  lessonProgress,
  onBack,
  onSelectLesson,
}) {
  return (
    <div className="space-y-7">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to Python & Coding
      </button>

      <div>
        <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
          <Code2 size={17} />
          PYTHON LEARNING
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
              {lessonProgress}%
            </span>
          </div>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white transition-all duration-500"
            style={{ width: `${lessonProgress}%` }}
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
          const isCompleted = completedLessons.includes(item.id);

          return (
            <button
              key={item.id}
              onClick={() => onSelectLesson(item.id)}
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
