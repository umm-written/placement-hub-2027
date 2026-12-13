
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Layers,
  ListChecks,
  Target,
} from "lucide-react";

export default function DsaHome({
  topics,
  onBack,
  onOpenComplexity,
  onOpenTopic,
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
          <Brain size={17} />
          PROBLEM SOLVING
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          DSA Practice
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Build problem-solving skills one topic at a time.
          Start with the fundamentals and gradually move
          towards advanced coding challenges.
        </p>
      </div>

      <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5">
        <div className="flex items-center gap-3">
          <Target className="text-violet-600" size={22} />

          <div>
            <h2 className="font-bold text-violet-900">
              Your learning milestone
            </h2>

            <p className="mt-1 text-sm text-violet-700">
              Work through the available DSA problem sets.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          Topics
        </h2>

        <button
          onClick={onOpenComplexity}
          className="mb-4 w-full rounded-2xl border border-violet-200 bg-violet-50 p-5 text-left transition hover:border-violet-300 hover:shadow-sm sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-violet-600">
              <BookOpen size={24} />
            </div>

            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-violet-700">
              Introduction
            </span>
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            Time & Space Complexity
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Understand Big-O notation and learn to analyse
            the efficiency of algorithms before solving DSA problems.
          </p>

          <div className="mt-5 flex items-center justify-end border-t border-violet-100 pt-4">
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-700">
              Start learning
              <ArrowRight size={16} />
            </span>
          </div>
        </button>

        <div className="space-y-3">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => onOpenTopic(topic.id)}
              className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Layers size={24} />
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Available
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {topic.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {topic.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <span className="flex items-center gap-2 text-xs text-slate-400">
                  <ListChecks size={15} />
                  {topic.problems.length} problems
                </span>

                <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600">
                  Explore topic
                  <ArrowRight size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold text-slate-700">
          More topics coming next
        </p>

        <p className="mt-1 text-sm text-slate-400">
          Searching, Sorting, Hash Maps, Two Pointers and more
          will be added progressively.
        </p>
      </div>
    </div>
  );
}
