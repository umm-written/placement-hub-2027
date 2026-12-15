
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import StudyTimer from "./StudyTimer";

describe("StudyTimer", () => {
  const task = {
    id: "task-1",
    title: "DSA Practice",
  };

  let onSessionComplete;
  let onSessionPartial;
  let onTaskChange;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-15T10:00:00"));
    localStorage.clear();

    onSessionComplete = vi.fn();
    onSessionPartial = vi.fn();
    onTaskChange = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function renderTimer(props = {}) {
    return render(
      <StudyTimer
        tasks={[task]}
        selectedTaskId=""
        onTaskChange={onTaskChange}
        onSessionComplete={onSessionComplete}
        onSessionPartial={onSessionPartial}
        {...props}
      />
    );
  }

  it("records partial time when paused without awarding completion XP", () => {
    renderTimer({ selectedTaskId: "task-1" });

    fireEvent.change(screen.getByLabelText(/track this session/i), {
      target: { value: "task-1" },
    });

    fireEvent.click(screen.getByRole("button", { name: /start focus/i }));

    act(() => {
      vi.advanceTimersByTime(2 * 60 * 1000);
    });

    fireEvent.click(screen.getByRole("button", { name: /pause/i }));

    expect(onSessionPartial).toHaveBeenCalledWith(
      expect.any(Number),
      "task-1"
    );

    const recordedSeconds = onSessionPartial.mock.calls[0][0];

    expect(recordedSeconds).toBeGreaterThanOrEqual(119);
    expect(recordedSeconds).toBeLessThanOrEqual(120);
    expect(onSessionComplete).not.toHaveBeenCalled();
  });

  it("does not double-count time across pause and resume", () => {
    renderTimer();

    fireEvent.click(screen.getByRole("button", { name: /start focus/i }));

    act(() => {
      vi.advanceTimersByTime(2 * 60 * 1000);
    });

    fireEvent.click(screen.getByRole("button", { name: /pause/i }));

    const firstRecorded = onSessionPartial.mock.calls.reduce(
      (total, call) => total + call[0],
      0
    );

    fireEvent.click(screen.getByRole("button", { name: /resume/i }));

    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });

    fireEvent.click(screen.getByRole("button", { name: /pause/i }));

    const totalRecorded = onSessionPartial.mock.calls.reduce(
      (total, call) => total + call[0],
      0
    );

    expect(firstRecorded).toBeGreaterThanOrEqual(119);
    expect(totalRecorded).toBeGreaterThanOrEqual(179);
    expect(totalRecorded).toBeLessThanOrEqual(180);
    expect(onSessionComplete).not.toHaveBeenCalled();
  });

  it("records partial time on reset without awarding completion XP", () => {
    renderTimer();

    fireEvent.click(screen.getByRole("button", { name: /start focus/i }));

    act(() => {
      vi.advanceTimersByTime(60 * 1000);
    });

    fireEvent.click(screen.getByTitle("Reset timer"));

    expect(onSessionPartial).toHaveBeenCalled();
    expect(onSessionComplete).not.toHaveBeenCalled();
    expect(screen.getByText("25:00")).toBeInTheDocument();
  });

  it("records exactly one completed session after 25 minutes", () => {
    renderTimer();

    fireEvent.click(screen.getByRole("button", { name: /start focus/i }));

    act(() => {
      vi.advanceTimersByTime(25 * 60 * 1000);
    });

    expect(onSessionComplete).toHaveBeenCalledTimes(1);
    expect(onSessionComplete).toHaveBeenCalledWith(1500, null);
    expect(onSessionPartial).not.toHaveBeenCalled();
  });

  it("restores a paused session without losing recorded time", () => {
    const { unmount } = renderTimer();

    fireEvent.click(screen.getByRole("button", { name: /start focus/i }));

    act(() => {
      vi.advanceTimersByTime(2 * 60 * 1000);
    });

    fireEvent.click(screen.getByRole("button", { name: /pause/i }));

    const saved = JSON.parse(
      localStorage.getItem("placement-hub-focus-session-v1")
    );

    expect(saved.recordedSeconds).toBeGreaterThanOrEqual(119);

    unmount();

    onSessionPartial.mockClear();
    onSessionComplete.mockClear();
    onTaskChange.mockClear();

    renderTimer();

    expect(screen.getByText("23:00")).toBeInTheDocument();

    expect(onSessionPartial).not.toHaveBeenCalled();
    expect(onSessionComplete).not.toHaveBeenCalled();
  });

  it("restores the selected task for a saved session", () => {
    localStorage.setItem(
      "placement-hub-focus-session-v1",
      JSON.stringify({
        remaining: 1200,
        running: false,
        endAt: null,
        taskId: "task-1",
        recordedSeconds: 300,
      })
    );

    renderTimer();

    expect(onTaskChange).toHaveBeenCalledWith("task-1");
  });
});
