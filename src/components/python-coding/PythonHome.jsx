
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Code2,
  Circle,
  Target,
} from "lucide-react";

export default function PythonHome({
  onBack,
  onOpenPythonLearning,
  onOpenDsaPractice,
  completedCount,
  pythonLessons,
  totalDsaProblems,
}) {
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
          Build your coding skills
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Learn Python from the ground up, then apply what
          you learn through structured DSA practice.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <button
          onClick={onOpenPythonLearning}
          className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <BookOpen size={27} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Python Learning
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Learn Python syntax, data types, conditions,
            loops, functions and other fundamentals.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-400">
              {completedCount}/{pythonLessons.length} lessons completed
            </span>

            <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600">
              Continue learning
              <ArrowRight size={16} />
            </span>
          </div>
        </button>

        <button
          onClick={onOpenDsaPractice}
          className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Brain size={27} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            DSA Practice
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Solve coding problems topic by topic. Start
            with the fundamentals and gradually develop your
            problem-solving skills.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-400">
              {totalDsaProblems} problems available
            </span>

            <span className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">
              Explore problems
              <ArrowRight size={16} />
            </span>
          </div>
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Target size={21} className="text-violet-600" />

          <h3 className="font-bold text-slate-900">
            Your learning path
          </h3>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={20}
              className="mt-0.5 text-emerald-500"
            />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Python Fundamentals
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Build a foundation in the language.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Circle
              size={20}
              className="mt-0.5 text-violet-500"
            />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                DSA and Problem Solving
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Apply Python to real coding challenges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
