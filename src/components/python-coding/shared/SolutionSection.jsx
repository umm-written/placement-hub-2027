
import { Code2 } from "lucide-react";

export default function SolutionSection({
  problem,
  showSolution,
  setShowSolution,
}) {
  return (
    <div className="mt-7 rounded-xl border border-emerald-100 bg-emerald-50 p-5">
      <div className="flex items-center gap-2 font-bold text-emerald-900">
        <Code2 size={19} />
        Python Solution
      </div>

      <p className="mt-1 text-sm text-emerald-700">
        Tried solving it yourself? Reveal the reference
        solution and understand how it works.
      </p>

      <button
        onClick={() => setShowSolution((current) => !current)}
        className="mt-4 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        {showSolution ? "Hide Solution" : "Reveal Python Solution"}
      </button>

      {showSolution && (
        <div className="mt-5 space-y-5">
          <div>
            <h3 className="mb-3 font-semibold text-slate-800">
              Reference implementation
            </h3>

            <pre className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-7 text-emerald-300">
              <code>{problem.solution}</code>
            </pre>
          </div>

          <div>
            <h3 className="mb-3 font-semibold text-slate-800">
              Step-by-step explanation
            </h3>

            <div className="space-y-3">
              {problem.explanation.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-white p-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                    {index + 1}
                  </span>

                  <p className="text-sm leading-6 text-slate-700">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-semibold text-slate-800">
              Complexity Analysis
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Time Complexity
                </p>
                <p className="mt-2 text-xl font-bold text-blue-900">
                  {problem.timeComplexity}
                </p>
              </div>

              <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                  Space Complexity
                </p>
                <p className="mt-2 text-xl font-bold text-violet-900">
                  {problem.spaceComplexity}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
