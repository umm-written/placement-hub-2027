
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
    });

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBe(0);
    expect(result.current.allTasks[0].done).toBe(false);
    expect(result.current.xpTransactions).toHaveLength(2);
    expect(
      result.current.xpTransactions.map(item => item.amount)
    ).toEqual([15, -15]);
  });

  it("does not award XP twice for the same completion", () => {
    const { result } = renderHook(() => useProgress());
    const taskId = createTask(result);

    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBe(15);

    // A second toggle uncompletes the task.
    act(() => {
      result.current.toggleTask(taskId);
    });

    expect(result.current.xp).toBe(0);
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
});
