
export default function DifficultyBadge({ difficulty }) {
  const styles = {
    Easy: "bg-emerald-50 text-emerald-700",
    Medium: "bg-amber-50 text-amber-700",
    Hard: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[difficulty] || "bg-slate-100 text-slate-600"
      }`}
    >
      {difficulty}
    </span>
  );
}
