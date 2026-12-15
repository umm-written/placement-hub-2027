
import { describe, it, expect } from "vitest";
import {
  formatDuration,
  carryForwardTasks,
  refreshProgressDate,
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
