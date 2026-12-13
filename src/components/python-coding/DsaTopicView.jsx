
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
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to DSA topics
      </button>

      <div>
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-violet-400">
          <Layers size={17} />
          DSA PRACTICE
        </div>

        <h1 className="text-3xl font-bold text-white">{topic.title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">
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
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <p className="text-xs text-slate-400">{level}</p>
              <p className="mt-1 text-2xl font-bold text-white">{count}</p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Problem set</h2>
          <p className="mt-1 text-sm text-slate-400">
            Choose a problem and work through it at your pace.
          </p>
        </div>

        <span className="text-xs font-medium text-slate-500">
          {topic.problems.length} problems
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {difficulties.map((level) => (
          <button
            key={level}
            onClick={() => onDifficultyChange(level)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              difficultyFilter === level
                ? "bg-violet-500 text-white"
                : "border border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-white"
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
            className="flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-violet-500/40 hover:bg-white/[0.06]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-sm font-bold text-slate-400">
              {topic.problems.indexOf(item) + 1}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-slate-400">
                {item.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <DifficultyBadge difficulty={item.difficulty} />
              <ArrowRight size={17} className="text-slate-500" />
            </div>
          </button>
        ))}

        {filteredProblems.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-slate-400">
            No problems found for this difficulty.
          </div>
        )}
      </div>
    </div>
  );
}
