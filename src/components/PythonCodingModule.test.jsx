
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import PythonCodingModule from "./PythonCodingModule";
import { pythonLessons } from "../data/pythonLessons";

vi.mock("./python-coding/PythonHome", () => ({
  default: ({ onOpenPythonLearning }) => (
    <button onClick={onOpenPythonLearning}>
      Open Python Learning
    </button>
  ),
}));

vi.mock("./python-coding/PythonLearning", () => ({
  default: ({
    pythonLessons,
    completedLessons,
    onSelectLesson,
  }) => (
    <div>
      {pythonLessons.map(lesson => (
        <button
          key={lesson.id}
          onClick={() => onSelectLesson(lesson.id)}
        >
          {lesson.title}
          {completedLessons.includes(lesson.id) ? " Completed" : ""}
        </button>
      ))}
    </div>
  ),
}));

vi.mock("./python-coding/PythonLessonView", () => ({
  default: ({ lesson, isCompleted, onToggleComplete }) => (
    <div>
      <h1>{lesson.title}</h1>
      <p>{isCompleted ? "Completed" : "Incomplete"}</p>
      <button onClick={onToggleComplete}>
        Toggle completion
      </button>
    </div>
  ),
}));

vi.mock("./python-coding/DsaProblemView", () => ({
  default: () => <div>DSA Problem</div>,
}));

vi.mock("./python-coding/ComplexityLesson", () => ({
  default: () => <div>Complexity Lesson</div>,
}));

vi.mock("./python-coding/DsaTopicView", () => ({
  default: () => <div>DSA Topic</div>,
}));

vi.mock("./python-coding/DsaHome", () => ({
  default: () => <div>DSA Home</div>,
}));

const STORAGE_KEY = "placement-hub-python-progress-v1";

describe("PythonCodingModule persistence", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("restores completed lessons from localStorage", () => {
    const lessonId = pythonLessons[0].id;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([lessonId])
    );

    render(<PythonCodingModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open Python Learning" })
    );

    expect(
      screen.getByRole("button", {
        name: new RegExp(`${pythonLessons[0].title} Completed`),
      })
    ).toBeInTheDocument();
  });

  it("saves a newly completed lesson", () => {
    const lesson = pythonLessons[0];

    render(<PythonCodingModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open Python Learning" })
    );

    fireEvent.click(
      screen.getByRole("button", { name: lesson.title })
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Toggle completion" })
    );

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    expect(saved).toContain(lesson.id);
  });

  it("saves an incomplete state when a lesson is uncompleted", () => {
    const lessonId = pythonLessons[0].id;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([lessonId])
    );

    render(<PythonCodingModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open Python Learning" })
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: new RegExp(`${pythonLessons[0].title} Completed`),
      })
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Toggle completion" })
    );

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    expect(saved).not.toContain(lessonId);
  });

  it("recovers from corrupted localStorage JSON", () => {
    localStorage.setItem(STORAGE_KEY, "{invalid-json");

    render(<PythonCodingModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open Python Learning" })
    );

    expect(
      screen.getByRole("button", { name: pythonLessons[0].title })
    ).toBeInTheDocument();
  });

  it("ignores stored progress that is not an array", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ completed: ["lesson-1"] })
    );

    render(<PythonCodingModule />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open Python Learning" })
    );

    expect(
      screen.getByRole("button", { name: pythonLessons[0].title })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", { name: new RegExp(`${pythonLessons[0].title} Completed`), })
    ).not.toBeInTheDocument();
  });
});
