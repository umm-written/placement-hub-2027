
import {
  ClipboardList,
  CheckCircle2,
  Clock3,
  Sparkles,
} from "lucide-react";

function SummaryCard({ label, value, icon: Icon, color }) {
  const styles = {
    violet: "bg-violet-50 text-violet-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
      <div
        className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${styles[color]}`}
      >
        <Icon size={20} />
      </div>

      <p className="text-xs text-slate-500">{label}</p>

      <p className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
        {value}
      </p>
    </div>
  );
}

export default function SummaryCards({
  totalTasks,
  completedCount,
  plannedMinutes,
  completedMinutes,
  formatDuration,
}) {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      <SummaryCard
        label="Total tasks"
        value={totalTasks}
        icon={ClipboardList}
        color="violet"
      />

      <SummaryCard
        label="Completed"
        value={`${completedCount}/${totalTasks}`}
        icon={CheckCircle2}
        color="green"
      />

      <SummaryCard
        label="Planned time"
        value={formatDuration(plannedMinutes)}
        icon={Clock3}
        color="blue"
      />

      <SummaryCard
        label="Completed time"
        value={formatDuration(completedMinutes)}
        icon={Sparkles}
        color="orange"
      />
    </div>
  );
}
