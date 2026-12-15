
import { History, Sparkles } from "lucide-react";
import TransactionItem from "./TransactionItem";

export default function TransactionHistory({ transactions = [] }) {
  const sortedTransactions = [...transactions].sort(
    (a, b) =>
      new Date(b.timestamp) - new Date(a.timestamp)
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
      <div className="flex items-center gap-3 border-b border-slate-100 p-5">
        <History className="text-violet-600" size={21} />

        <div>
          <h3 className="font-bold text-slate-900">
            Transaction history
          </h3>

          <p className="text-xs text-slate-400">
            {transactions.length} recorded transactions
          </p>
        </div>
      </div>

      {sortedTransactions.length === 0 ? (
        <div className="px-5 py-16 text-center">
          <Sparkles
            className="mx-auto text-violet-400"
            size={32}
          />

          <p className="mt-4 font-semibold text-slate-700">
            Your journey starts here!
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Complete tasks and focus sessions to earn XP.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {sortedTransactions.map(transaction => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
            />
          ))}
        </div>
      )}
    </div>
  );
}
