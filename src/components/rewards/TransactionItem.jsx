
import { TrendingUp, TrendingDown } from "lucide-react";

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function TransactionItem({ transaction }) {
  const positive = transaction.amount > 0;

  return (
    <div className="flex items-center gap-3 p-5">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          positive
            ? "bg-emerald-50 text-emerald-600"
            : "bg-rose-50 text-rose-600"
        }`}
      >
        {positive
          ? <TrendingUp size={19} />
          : <TrendingDown size={19} />}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">
          {transaction.description}
        </p>

        <p className="mt-1 text-xs text-slate-400">
          {formatDate(transaction.timestamp)}
        </p>
      </div>

      <span
        className={`shrink-0 text-sm font-bold ${
          positive ? "text-emerald-600" : "text-rose-600"
        }`}
      >
        {positive ? "+" : ""}
        {transaction.amount} XP
      </span>
    </div>
  );
}
