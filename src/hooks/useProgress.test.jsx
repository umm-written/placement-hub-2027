
import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import useProgress from "./useProgress";

describe("useProgress", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  function createTask(result) {
    act(() => {
      result.current.addTask({
        title: "DSA Practice",
        category: "DSA",
        estimatedMinutes: 30,
      });
    });

    return result.current.allTasks[0].id;
  }

  it("adds a valid task", () => {
    const { result } = renderHook(() => useProgress());

    const taskId = createTask(result);
    const task = result.current.allTasks.find(
      item => item.id === taskId
    );

    expect(task).toBeDefined();
    expect(task.title).toBe("DSA Practice");
    expect(task.done).toBe(false);
    expect(task.estimatedMinutes).toBe(30);
  });

  it("rejects an invalid task", () => {
    const { result } = renderHook(() => useProgress());

    let added;

    act(() => {
      added = result.current.addTask({
        title: "",
        category: "DSA",
        estimatedMinutes: 30,
      });
    });

    expect(added).toBe(false);
    expect(result.current.allTasks).toHaveLength(0);
  });

  it("awards 15 XP when completing a task", () => {
    const { result } = renderHook(() => useProgress());
    const taskId = createTask(result);

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBe(15);
    expect(result.current.allTasks[0].done).toBe(true);
    expect(result.current.xpTransactions).toHaveLength(1);
    expect(result.current.xpTransactions[0].amount).toBe(15);
  });

  it("reverses 15 XP when uncompleting a task", () => {
    const { result } = renderHook(() => useProgress());
    const taskId = createTask(result);

    act(() => {
      result.current.toggleTask(taskId);
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBe(0);
    expect(result.current.allTasks[0].done).toBe(false);
    expect(result.current.xpTransactions.map(item => item.amount))
      .toEqual([15, -15]);
  });

  it("does not award XP twice for the same completion", () => {
    const { result } = renderHook(() => useProgress());
    const taskId = createTask(result);

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBe(15);

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBe(0);
  });

  it("reverses XP when deleting a completed task", () => {
    const { result } = renderHook(() => useProgress());
    const taskId = createTask(result);

    act(() => {
      result.current.toggleTask(taskId);
      result.current.deleteTask(taskId);
    });

    expect(result.current.xp).toBe(0);
    expect(result.current.allTasks).toHaveLength(0);
    expect(result.current.xpTransactions.map(item => item.amount))
      .toEqual([15, -15]);
  });

  it("does not allow XP to fall below zero", () => {
    const { result } = renderHook(() => useProgress());

    const taskId = createTask(result);

    act(() => {
      result.current.toggleTask(taskId);
      result.current.toggleTask(taskId);
      result.current.toggleTask(taskId);
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBeGreaterThanOrEqual(0);
  });

  it("records completed focus sessions correctly", () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.completeFocusSession(1500);
    });

    expect(result.current.xp).toBe(25);
    expect(result.current.totalSeconds).toBe(1500);
    expect(result.current.todaySeconds).toBe(1500);
    expect(result.current.xpTransactions[0].amount).toBe(25);
  });

  it("records partial focus time without awarding XP", () => {
    const { result } = renderHook(() => useProgress());
    const taskId = createTask(result);

    act(() => {
      result.current.recordPartialFocusTime(720, taskId);
    });

    expect(result.current.totalSeconds).toBe(720);
    expect(result.current.todaySeconds).toBe(720);
    expect(result.current.xp).toBe(0);
    expect(result.current.allTasks[0].actualMinutes).toBe(12);
    expect(result.current.xpTransactions).toHaveLength(0);
  });

  it("keeps the XP ledger balanced", () => {
    const { result } = renderHook(() => useProgress());
    const taskId = createTask(result);

    act(() => {
      result.current.toggleTask(taskId);
      result.current.completeFocusSession(1500);
      result.current.deleteTask(taskId);
    });

    const ledgerTotal = result.current.xpTransactions.reduce(
      (sum, transaction) => sum + transaction.amount,
      0
    );

    expect(ledgerTotal).toBe(result.current.xp);
  });

  it("returns ₹0 for 59 minutes of lifetime focus time", () => {
    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        date: new Date().toISOString().slice(0, 10),
        totalSeconds: 3540,
        todaySeconds: 3540,
        xp: 0,
        xpMigrationV2: true,
        tasks: [],
        completedDates: [],
        xpTransactions: [],
      })
    );

    const { result } = renderHook(() => useProgress());

    expect(result.current.wallet).toBe(0);
  });

  it("awards ₹10 for 60 minutes of lifetime focus time", () => {
    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        totalSeconds: 3600,
        xp: 0,
        xpMigrationV2: true,
        tasks: [],
        completedDates: [],
        xpTransactions: [],
      })
    );

    const { result } = renderHook(() => useProgress());

    expect(result.current.wallet).toBe(10);
  });

  it("awards ₹20 for 120 minutes of lifetime focus time", () => {
    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        totalSeconds: 7200,
        xp: 0,
        xpMigrationV2: true,
        tasks: [],
        completedDates: [],
        xpTransactions: [],
      })
    );

    const { result } = renderHook(() => useProgress());

    expect(result.current.wallet).toBe(20);
  });

  it("calculates wallet from lifetime time, including partial sessions", () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.recordPartialFocusTime(5400);
    });

    expect(result.current.wallet).toBe(10);
  });

  it("starts a streak at 1 when today is completed", () => {
    const { result } = renderHook(() => useProgress());

    act(() => {
      result.current.completeFocusSession(1500);
    });

    expect(result.current.streak).toBe(1);
  });

  it("counts consecutive completed days", () => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const formatDate = date => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        totalSeconds: 3000,
        xp: 0,
        xpMigrationV2: true,
        tasks: [],
        completedDates: [
          formatDate(today),
          formatDate(yesterday),
        ],
        xpTransactions: [],
      })
    );

    const { result } = renderHook(() => useProgress());

    expect(result.current.streak).toBe(2);
  });

  it("breaks a streak when a day is missing", () => {
    const today = new Date();
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(today.getDate() - 2);

    const formatDate = date => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    };

    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        xp: 0,
        xpMigrationV2: true,
        tasks: [],
        completedDates: [formatDate(today), formatDate(twoDaysAgo)],
        xpTransactions: [],
      })
    );

    const { result } = renderHook(() => useProgress());

    expect(result.current.streak).toBe(1);
  });

  it("preserves yesterday's streak when today has no activity", () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const year = yesterday.getFullYear();
    const month = String(yesterday.getMonth() + 1).padStart(2, "0");
    const day = String(yesterday.getDate()).padStart(2, "0");
    const yesterdayKey = `${year}-${month}-${day}`;

    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        xp: 0,
        xpMigrationV2: true,
        tasks: [],
        completedDates: [yesterdayKey],
        xpTransactions: [],
      })
    );

    const { result } = renderHook(() => useProgress());

    expect(result.current.streak).toBe(1);
  });
});
