
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import AptitudeModule from "./AptitudeModule";

const PROGRESS_KEY = "placement-hub-aptitude-progress-v1";
const ATTEMPTS_KEY = "placement-hub-aptitude-attempts-v1";
const ACTIVE_CHAPTER_KEY = "placement-hub-aptitude-active-chapter-v1";

vi.mock("./aptitude/AptitudeChapterList", () => ({
  default: ({ chapters, onSelectChapter }) => (
    <div>
      {chapters.map(chapter => (
        <button
          key={chapter.id}
          onClick={() => onSelectChapter(chapter.id)}
        >
          {chapter.title}
        </button>
      ))}
    </div>
  ),
}));

vi.mock("./aptitude/AptitudeLessonView", () => ({
  default: ({ lesson, completedLessons, onMarkComplete }) => (
    <div>
      <h2>{lesson.title}</h2>
      <p>
        {completedLessons.includes(lesson.id)
          ? "Lesson completed"
          : "Lesson incomplete"}
      </p>
      <button onClick={onMarkComplete}>Mark lesson complete</button>
    </div>
  ),
}));

vi.mock("./aptitude/AptitudeTimedTest", () => ({
  default: ({
    testQuestions,
    onStartTest,
    onSelectAnswer,
    onSubmit,
  }) => (
    <div>
      <button onClick={onStartTest}>Start test</button>
      {testQuestions[0] && (
        <button
          onClick={() =>
            onSelectAnswer(
              testQuestions[0].id,
              testQuestions[0].answer
            )
          }
        >
          Answer first question correctly
        </button>
      )}
      <button onClick={onSubmit}>Submit test</button>
    </div>
  ),
}));

vi.mock("./aptitude/AptitudePracticeView", () => ({
  default: () => <div>Practice view</div>,
}));

vi.mock("./aptitude/AptitudeAttemptHistory", () => ({
  default: ({ attempts }) => (
    <div>
      <p>Attempt count: {attempts.length}</p>
      {attempts.map(attempt => (
        <p key={attempt.id}>{attempt.chapterTitle}</p>
      ))}
    </div>
  ),
}));

describe("AptitudeModule persistence", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("restores completed chapter lessons", () => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ percentages: ["lesson-1"] })
    );

    localStorage.setItem(ACTIVE_CHAPTER_KEY, "percentages");

    render(<AptitudeModule />);

    expect(screen.getByText(/1\s*\/\s*8/)).toBeInTheDocument();
  });

  it("saves newly completed lessons", async () => {
    localStorage.setItem(ACTIVE_CHAPTER_KEY, "percentages");

    render(<AptitudeModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Mark lesson complete" })
    );

    await waitFor(() => {
      const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY));
      expect(saved.percentages).toHaveLength(1);
    });
  });

  it("restores the active chapter after remount", () => {
    localStorage.setItem(ACTIVE_CHAPTER_KEY, "percentages");

    const { unmount } = render(<AptitudeModule />);

    expect(
      screen.getByRole("button", { name: "Back to chapters" })
    ).toBeInTheDocument();

    unmount();

    render(<AptitudeModule />);

    expect(
      screen.getByRole("button", { name: "Back to chapters" })
    ).toBeInTheDocument();
  });

  it("restores aptitude attempt history", () => {
    localStorage.setItem(ACTIVE_CHAPTER_KEY, "percentages");

    localStorage.setItem(
      ATTEMPTS_KEY,
      JSON.stringify([
        {
          id: "attempt-1",
          chapterId: "percentages",
          chapterTitle: "Percentages",
          score: 5,
          totalQuestions: 10,
          attemptedQuestions: 8,
          accuracy: 50,
          attemptedAt: new Date().toISOString(),
        },
      ])
    );

    render(<AptitudeModule />);

    expect(screen.getByText("Attempt count: 1")).toBeInTheDocument();
    expect(screen.getAllByText("Percentages")).toHaveLength(2);
  });

  it("saves a newly completed timed-test attempt", async () => {
    render(<AptitudeModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Percentages" })
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Timed mixed test" })
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Start test" })
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Answer first question correctly",
      })
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Submit test" })
    );

    await waitFor(() => {
      const saved = JSON.parse(localStorage.getItem(ATTEMPTS_KEY));

      expect(saved).toHaveLength(1);
      expect(saved[0].chapterId).toBe("percentages");
      expect(saved[0].score).toBe(1);
      expect(saved[0].attemptedQuestions).toBe(1);
    });
  });

  it("recovers from corrupted aptitude progress and attempt data", () => {
    localStorage.setItem(PROGRESS_KEY, "{invalid-json");
    localStorage.setItem(ATTEMPTS_KEY, "{invalid-json");

    render(<AptitudeModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Percentages" })
    );

    expect(screen.getByText("Attempt count: 0")).toBeInTheDocument();
  });
});
