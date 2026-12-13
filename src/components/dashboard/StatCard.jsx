
export default function StatCard({
  icon: Icon,
  label,
  value,
  note,
  color,
}) {
  const colors = {
    violet: "bg-violet-50 text-violet-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5">
      <div
        className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${colors[color]}`}
      >
        <Icon size={20} />
      </div>

      <p className="text-sm text-slate-500">{label}</p>

      <h3 className="mt-1 text-2xl font-bold text-slate-900">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">{note}</p>
    </div>
  );
}
