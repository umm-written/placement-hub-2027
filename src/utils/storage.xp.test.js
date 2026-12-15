
import { describe, it, expect, beforeEach } from "vitest";
import { loadProgress } from "./storage";

const STORAGE_KEY = "placement-hub-progress-v1";

describe("XP reconciliation", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("preserves a balanced XP ledger", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        date: "2026-12-15",
        xp: 40,
        xpMigrationV2: true,
        xpTransactions: [
          { id: "1", amount: 15 },
          { id: "2", amount: 25 },
        ],
        tasks: [],
      })
    );

    const progress = loadProgress();

    expect(progress.xp).toBe(40);
    expect(
      progress.xpTransactions.reduce(
        (sum, transaction) => sum + transaction.amount,
        0
      )
    ).toBe(40);
  });

  it("reconciles an inconsistent XP balance", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        date: "2026-12-15",
        xp: 50,
        xpMigrationV2: true,
        xpTransactions: [
          { id: "1", amount: 15 },
          { id: "2", amount: 15 },
        ],
        tasks: [],
      })
    );

    const progress = loadProgress();

    const ledgerTotal = progress.xpTransactions.reduce(
      (sum, transaction) => sum + transaction.amount,
      0
    );

    expect(progress.xp).toBe(50);
    expect(ledgerTotal).toBe(50);

    expect(
      progress.xpTransactions.some(
        transaction => transaction.type === "balance_reconciliation"
      )
    ).toBe(true);
  });

  it("resets legacy XP data during migration", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        date: "2026-12-15",
        xp: 100,
        tasks: [],
      })
    );

    const progress = loadProgress();

    expect(progress.xp).toBe(0);
    expect(progress.xpMigrationV2).toBe(true);
    expect(progress.xpTransactions).toEqual([]);
  });

  it("handles corrupted stored JSON safely", () => {
    localStorage.setItem(STORAGE_KEY, "{invalid-json");

    const progress = loadProgress();

    expect(progress.xp).toBe(0);
    expect(progress.tasks).toEqual([]);
  });
});
