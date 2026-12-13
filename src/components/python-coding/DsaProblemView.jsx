
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import DifficultyBadge from "./shared/DifficultyBadge";

export default function DsaTopicView({
  topic,
  difficulties,
  difficultyFilter,
  onDifficultyChange,
  filteredProblems,
  onSelectProblem,
  onBack,
}) {
  return (
    <div className="space-y-7">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to DSA topics
      </button>

      <div>
        <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
          <Layers size={17} />
          DSA PRACTICE
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {topic.title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          {topic.description}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {["Easy", "Medium", "Hard"].map((level) => {
          const count = topic.problems.filter(
            (item) => item.difficulty === level
          ).length;

          return (
            <div
              key={level}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="text-xs text-slate-400">{level}</p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {count}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Problem set
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Choose a problem and work through it at your pace.
          </p>
        </div>

        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
          {topic.problems.length} problems
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {difficulties.map((level) => (
          <button
            key={level}
            onClick={() => onDifficultyChange(level)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              difficultyFilter === level
                ? "bg-violet-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:text-violet-700"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredProblems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectProblem(item.id)}
            className="flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-violet-200 hover:shadow-sm sm:p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-sm font-bold text-violet-700">
              {topic.problems.indexOf(item) + 1}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">
                {item.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
              <DifficultyBadge difficulty={item.difficulty} />

              <ArrowRight size={17} className="text-slate-500" />
            </div>
          </button>
        ))}

        {filteredProblems.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No problems found for this difficulty.
          </div>
        )}
      </div>
    </div>
  );
}
