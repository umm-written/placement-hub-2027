
import {
  Trophy,
  Sparkles,
} from "lucide-react";

import RewardSummary from "./RewardSummary";
import TransactionHistory from "./TransactionHistory";

export default function Rewards({ xp, xpTransactions = [] }) {
  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-violet-600">
          Your achievements
        </p>

        <h2 className="mt-1 flex items-center gap-2 text-3xl font-bold text-slate-900">
          <Trophy className="text-violet-600" size={28} />
          Reward Ledger
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Every effort counts. Here's your XP history.
        </p>
      </div>

      <RewardSummary
        xp={xp}
        transactions={xpTransactions}
      />

      <TransactionHistory
        transactions={xpTransactions}
      />

      <div className="flex items-center gap-2 rounded-xl bg-violet-50 p-4 text-sm text-violet-700">
        <Sparkles size={18} className="shrink-0" />
        Keep showing up. Every small win adds up!
      </div>
    </div>
  );
}
