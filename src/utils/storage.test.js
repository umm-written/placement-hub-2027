
import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  formatDuration,
  carryForwardTasks,
  refreshProgressDate,
  loadProgress,
  saveProgress,
  getToday,
} from "./storage";

describe("formatDuration", () => {
  it("formats minutes correctly", () => {
    expect(formatDuration(45)).toBe("45 min");
  });

  it("formats whole hours correctly", () => {
    expect(formatDuration(120)).toBe("2h");
  });

  it("formats hours and remaining minutes", () => {
    expect(formatDuration(90)).toBe("1h 30m");
  });

  it("handles invalid durations", () => {
    expect(formatDuration(0)).toBe("0 min");
  });
});

describe("carryForwardTasks", () => {
  it("moves unfinished past tasks to today", () => {
    const tasks = [
      { id: "1", date: "2026-12-14", done: false },
    ];

    const result = carryForwardTasks(tasks, "2026-12-15");

    expect(result[0].date).toBe("2026-12-15");
  });

  it("does not move completed tasks", () => {
    const tasks = [
      { id: "1", date: "2026-12-14", done: true },
    ];

    const result = carryForwardTasks(tasks, "2026-12-15");

    expect(result[0].date).toBe("2026-12-14");
  });

  it("does not move future tasks", () => {
    const tasks = [
      { id: "1", date: "2026-12-16", done: false },
    ];

    const result = carryForwardTasks(tasks, "2026-12-15");

    expect(result[0].date).toBe("2026-12-16");
  });
});

describe("refreshProgressDate", () => {
  it("resets daily time but preserves lifetime time", () => {
    const progress = {
      date: "2026-12-14",
      todaySeconds: 1800,
      totalSeconds: 7200,
      tasks: [],
    };

    const result = refreshProgressDate(progress, "2026-12-15");

    expect(result.todaySeconds).toBe(0);
    expect(result.totalSeconds).toBe(7200);
    expect(result.date).toBe("2026-12-15");
  });
});

describe("loadProgress recovery and migration", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("creates initial progress when no saved data exists", () => {
    const progress = loadProgress();

    expect(progress.date).toBe(getToday());
    expect(progress.tasks).toEqual([]);
    expect(progress.totalSeconds).toBe(0);
    expect(progress.todaySeconds).toBe(0);
    expect(progress.xp).toBe(0);
    expect(progress.completedDates).toEqual([]);
  });

  it("migrates older task records into the current structure", () => {
    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        date: "2026-12-14",
        tasks: [
          {
            title: "Old task",
            time: "45 min",
          },
        ],
      })
    );

    const progress = loadProgress();
    const task = progress.tasks[0];

    expect(task.id).toBeDefined();
    expect(task.title).toBe("Old task");
    expect(task.category).toBe("Other");
    expect(task.description).toBe("");
    expect(task.estimatedMinutes).toBe(45);
    expect(task.actualMinutes).toBe(0);
    expect(task.done).toBe(false);
    expect(task.date).toBe(getToday());
    expect(task.completedAt).toBe(null);
  });

  it("recovers unfinished tasks after multiple missed days", () => {
    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        date: "2026-12-10",
        tasks: [
          {
            id: "unfinished",
            title: "Unfinished",
            date: "2026-12-10",
            done: false,
          },
          {
            id: "completed",
            title: "Completed",
            date: "2026-12-10",
            done: true,
          },
        ],
        totalSeconds: 7200,
        todaySeconds: 1800,
        completedDates: ["2026-12-10"],
        xp: 0,
        xpMigrationV2: true,
        xpTransactions: [],
      })
    );

    const progress = loadProgress();

    expect(progress.tasks[0].date).toBe(getToday());
    expect(progress.tasks[1].date).toBe("2026-12-10");
    expect(progress.todaySeconds).toBe(0);
    expect(progress.totalSeconds).toBe(7200);
    expect(progress.completedDates).toEqual(["2026-12-10"]);
  });

  it("handles missing task and completed-date arrays", () => {
    localStorage.setItem(
      "placement-hub-progress-v1",
      JSON.stringify({
        xp: 0,
        xpMigrationV2: true,
      })
    );

    const progress = loadProgress();

    expect(progress.tasks).toEqual([]);
    expect(progress.completedDates).toEqual([]);
    expect(progress.claimedTaskIds).toEqual([]);
    expect(progress.xpTransactions).toEqual([]);
  });

  it("recovers safely when localStorage reading fails", () => {
    const spy = vi.spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("Storage unavailable");
      });

    const progress = loadProgress();

    expect(progress.tasks).toEqual([]);
    expect(progress.xp).toBe(0);

    spy.mockRestore();
  });

  it("does not crash when localStorage saving fails", () => {
    const spy = vi.spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("Storage unavailable");
      });

    expect(() => saveProgress({
      tasks: [],
      xp: 0,
    })).not.toThrow();

    spy.mockRestore();
  });
});
