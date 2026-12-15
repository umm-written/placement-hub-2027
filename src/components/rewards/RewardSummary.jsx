
import {
  Trophy,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function RewardSummary({ xp, transactions = [] }) {
  const earned = transactions
    .filter(item => item.amount > 0)
    .reduce((sum, item) => sum + item.amount, 0);

  const reversed = transactions
    .filter(item => item.amount < 0)
    .reduce((sum, item) => sum + Math.abs(item.amount), 0);

  const stats = [
    {
      label: "Total earned",
      value: `+${earned} XP`,
      icon: TrendingUp,
      color: "text-emerald-500",
    },
    {
      label: "Total reversed",
      value: `-${reversed} XP`,
      icon: TrendingDown,
      color: "text-rose-500",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-6 text-white">
        <Trophy size={25} />

        <p className="mt-4 text-sm text-violet-100">
          Current balance
        </p>

        <p className="mt-1 text-3xl font-bold">
          {xp} XP
        </p>
      </div>

      {stats.map(stat => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-100 bg-white p-6"
          >
            <Icon className={stat.color} size={25} />

            <p className="mt-4 text-sm text-slate-500">
              {stat.label}
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stat.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
