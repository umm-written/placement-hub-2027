
import { ArrowLeft, Circle, Code2 } from "lucide-react";
import DifficultyBadge from "./shared/DifficultyBadge";
import HintSection from "./shared/HintSection";
import SolutionSection from "./shared/SolutionSection";

export default function DsaProblemView({
  topic,
  problem,
  onBack,
  visibleHints,
  setVisibleHints,
  showSolution,
  setShowSolution,
}) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to {topic.title} problems
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
            DSA PRACTICE · {topic.title.toUpperCase()}
          </span>

          <DifficultyBadge difficulty={problem.difficulty} />
        </div>

        <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
          {problem.title}
        </h1>

        <div className="mt-6">
          <h3 className="font-bold text-slate-900">
            Problem statement
          </h3>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            {problem.description}
          </p>
        </div>

        <div className="mt-7">
          <h3 className="font-bold text-slate-900">
            Examples
          </h3>

          <div className="mt-3 space-y-4">
            {problem.examples.map((example, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Example {index + 1}
                </p>

                <div className="mt-3 space-y-2 text-sm">
                  <p>
                    <span className="font-semibold text-slate-700">
                      Input:
                    </span>{" "}
                    <code className="text-violet-700">
                      {example.input}
                    </code>
                  </p>

                  <p>
                    <span className="font-semibold text-slate-700">
                      Output:
                    </span>{" "}
                    <code className="text-emerald-700">
                      {example.output}
                    </code>
                  </p>

                  <p className="leading-6 text-slate-500">
                    {example.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <h3 className="font-bold text-slate-900">
            Constraints
          </h3>

          <ul className="mt-3 space-y-2">
            {problem.constraints.map((constraint, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-slate-600"
              >
                <Circle
                  size={7}
                  className="mt-1.5 shrink-0 fill-violet-500 text-violet-500"
                />
                <code>{constraint}</code>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 rounded-xl border border-violet-100 bg-violet-50 p-4">
          <div className="flex items-center gap-2 font-semibold text-violet-900">
            <Code2 size={18} />
            Your task
          </div>

          <p className="mt-2 text-sm leading-6 text-violet-800">
            Try solving this problem in Python using your
            preferred code editor.
          </p>
        </div>

        <HintSection
          hints={problem.hints}
          visibleHints={visibleHints}
          setVisibleHints={setVisibleHints}
        />

        <SolutionSection
          problem={problem}
          showSolution={showSolution}
          setShowSolution={setShowSolution}
        />
      </div>
    </div>
  );
}
