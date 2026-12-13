
import { Lightbulb } from "lucide-react";

export default function HintSection({
  hints,
  visibleHints,
  setVisibleHints,
}) {
  return (
    <div className="mt-7 rounded-xl border border-amber-100 bg-amber-50 p-5">
      <div className="flex items-center gap-2 font-bold text-amber-900">
        <Lightbulb size={19} />
        Need a hint?
      </div>

      <p className="mt-1 text-sm text-amber-700">
        Try solving the problem yourself first.
        Reveal hints one at a time when you get stuck.
      </p>

      {visibleHints > 0 && (
        <div className="mt-4 space-y-3">
          {hints.slice(0, visibleHints).map((hint, index) => (
            <div
              key={index}
              className="rounded-xl border border-amber-200 bg-white p-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                Hint {index + 1}
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-700">
                {hint}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium text-amber-700">
          {visibleHints} of {hints.length} hints revealed
        </span>

        <button
          onClick={() =>
            setVisibleHints((current) =>
              Math.min(current + 1, hints.length)
            )
          }
          disabled={visibleHints >= hints.length}
          className="rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {visibleHints >= hints.length
            ? "All hints revealed"
            : visibleHints === 0
              ? "Reveal first hint"
              : "Reveal next hint"}
        </button>
      </div>
    </div>
  );
}
