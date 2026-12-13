
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  Lightbulb,
  Target,
  Trophy,
  Brain,
  Layers,
  ListChecks,
} from "lucide-react";

import { pythonLessons } from "../data/pythonLessons";
import { arraysTopic } from "../data/dsa/arrays";

const PROGRESS_KEY = "placement-hub-python-progress-v1";

const difficulties = ["All", "Easy", "Medium", "Hard"];

function loadProgress() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(PROGRESS_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function DifficultyBadge({ difficulty }) {
  const styles = {
    Easy: "bg-emerald-50 text-emerald-700",
    Medium: "bg-amber-50 text-amber-700",
    Hard: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[difficulty] || "bg-slate-100 text-slate-600"
      }`}
    >
      {difficulty}
    </span>
  );
}

export default function PythonCodingModule({ onBack }) {
  const [completedLessons, setCompletedLessons] =
    useState(loadProgress);

  const [activeSection, setActiveSection] =
    useState("home");

  const [activeLesson, setActiveLesson] =
    useState(null);

  const [activeTopic, setActiveTopic] =
    useState(null);

  const [activeProblem, setActiveProblem] =
    useState(null);

  const [visibleHints, setVisibleHints] = useState(0);

  const [showSolution, setShowSolution] = useState(false);

  const [difficultyFilter, setDifficultyFilter] =
    useState("All");

  useEffect(() => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify(completedLessons)
    );
  }, [completedLessons]);

  const lesson = pythonLessons.find(
    (item) => item.id === activeLesson
  );

  const lessonIndex = pythonLessons.findIndex(
    (item) => item.id === activeLesson
  );

  const topic = activeTopic === "arrays"
    ? arraysTopic
    : null;

  const problem = topic?.problems.find(
    (item) => item.id === activeProblem
  );

  const completedCount = completedLessons.length;

  const lessonProgress = Math.round(
    (completedCount / pythonLessons.length) * 100
  );

  const filteredProblems = topic
    ? topic.problems.filter(
        (item) =>
          difficultyFilter === "All" ||
          item.difficulty === difficultyFilter
      )
    : [];

  function toggleLessonComplete(lessonId) {
    setCompletedLessons((current) => {
      if (current.includes(lessonId)) {
        return current.filter((id) => id !== lessonId);
      }

      return [...current, lessonId];
    });
  }

  function goToNextLesson() {
    if (lessonIndex < pythonLessons.length - 1) {
      setActiveLesson(
        pythonLessons[lessonIndex + 1].id
      );
    }
  }

  function goToPreviousLesson() {
    if (lessonIndex > 0) {
      setActiveLesson(
        pythonLessons[lessonIndex - 1].id
      );
    }
  }

  function openPythonLearning() {
    setActiveSection("python");
    setActiveLesson(null);
  }

  function openDsaPractice() {
    setActiveSection("dsa");
    setActiveTopic(null);
    setActiveProblem(null);
    setDifficultyFilter("All");
  }

  function openTopic(topicId) {
    setActiveTopic(topicId);
    setActiveProblem(null);
    setDifficultyFilter("All");
  }

  function backToDsaTopics() {
    setActiveTopic(null);
    setActiveProblem(null);
    setDifficultyFilter("All");
  }

  function backToProblemList() {
    setActiveProblem(null);
    setVisibleHints(0);
    setShowSolution(false);
  }


  // --------------------------------
  // Time & Space Complexity lesson
  // --------------------------------

  if (activeSection === "complexity") {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setActiveSection("dsa")}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to DSA topics
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
            <BookOpen size={17} />
            DSA FUNDAMENTALS · INTRODUCTION
          </div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            Time & Space Complexity
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Before solving DSA problems, you need to understand how
            efficiently your code runs. Complexity helps us estimate
            how an algorithm behaves as the input size grows.
          </p>

          <div className="mt-7 space-y-7">
            <section>
              <h2 className="text-lg font-bold text-slate-900">
                1. What is Time Complexity?
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Time complexity describes how the number of operations
                performed by an algorithm grows with the size of its
                input. We don't measure actual seconds; we study how
                the work increases as the input gets larger.
              </p>

              <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
                <code>{`numbers = [1, 2, 3, 4, 5]

print(numbers[0])`}</code>
              </pre>

              <p className="mt-2 text-sm text-slate-600">
                Accessing an element by index takes approximately the
                same amount of work regardless of the array size.
                This is <strong>O(1)</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-900">
                2. What is Space Complexity?
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Space complexity describes how much additional memory
                an algorithm needs as the input grows. This includes
                variables, data structures and extra storage used
                during execution.
              </p>

              <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
                <code>{`def create_list(n):
    result = []

    for i in range(n):
        result.append(i)

    return result`}</code>
              </pre>

              <p className="mt-2 text-sm text-slate-600">
                The new list grows with n, so its auxiliary space
                complexity is <strong>O(n)</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-900">
                3. Understanding Big-O Notation
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Big-O notation describes the upper-bound growth rate
                of an algorithm. It helps compare algorithms without
                depending on a particular computer or programming
                language.
              </p>

              <div className="mt-4 space-y-3">
                {[
                  {
                    name: "O(1) — Constant",
                    detail: "The number of operations stays approximately constant.",
                    example: "Accessing an array element by index."
                  },
                  {
                    name: "O(log n) — Logarithmic",
                    detail: "The problem size is reduced by a factor at each step.",
                    example: "Binary search in a sorted array."
                  },
                  {
                    name: "O(n) — Linear",
                    detail: "The work grows proportionally with input size.",
                    example: "Traversing an array once."
                  },
                  {
                    name: "O(n log n) — Linearithmic",
                    detail: "The work grows slightly faster than linear.",
                    example: "Merge sort."
                  },
                  {
                    name: "O(n²) — Quadratic",
                    detail: "The work grows roughly with the square of input size.",
                    example: "Two nested loops over the same array."
                  }
                ].map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <h3 className="font-bold text-violet-700">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {item.detail}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Example: {item.example}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-900">
                4. See the difference in Python
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Consider these two approaches to finding an element.
              </p>

              <div className="mt-4">
                <h3 className="font-semibold text-slate-800">
                  Approach A — Linear Search: O(n)
                </h3>
                <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
                  <code>{`def search(arr, target):
    for num in arr:
        if num == target:
            return True
    return False`}</code>
                </pre>
                <p className="mt-2 text-sm text-slate-600">
                  In the worst case, every element must be checked.
                </p>
              </div>

              <div className="mt-5">
                <h3 className="font-semibold text-slate-800">
                  Approach B — Binary Search: O(log n)
                </h3>
                <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-emerald-300">
                  <code>{`def binary_search(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return True
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return False`}</code>
                </pre>
                <p className="mt-2 text-sm text-slate-600">
                  Each step eliminates half the remaining search
                  space. The array must be sorted for this approach.
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-amber-100 bg-amber-50 p-4">
              <h2 className="flex items-center gap-2 font-bold text-amber-900">
                <Lightbulb size={18} />
                Remember these rules
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-800">
                <li>• Ignore constant factors: O(2n) becomes O(n).</li>
                <li>• Keep the fastest-growing term: O(n² + n) becomes O(n²).</li>
                <li>• Consecutive loops usually add their complexities.</li>
                <li>• Nested loops usually multiply their complexities.</li>
                <li>• Always consider the input size and the assumptions.</li>
              </ul>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <span className="text-xs text-slate-400">
                Introductory lesson · No completion tracking yet
              </span>

              <button
                onClick={() => {
                  setActiveSection("dsa");
                  openTopic("arrays");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Start Arrays
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------
  // Individual Python lesson
  // --------------------------------

  if (lesson) {
    const isCompleted = completedLessons.includes(
      lesson.id
    );

    return (
      <div className="space-y-6">
        <button
          onClick={() => setActiveLesson(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to Python lessons
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
              PYTHON FUNDAMENTALS · LESSON {lessonIndex + 1}
            </span>

            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Clock3 size={14} />
              {lesson.duration}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            {lesson.title}
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            {lesson.content}
          </p>

          <div className="mt-7">
            <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-900">
              <Code2 size={18} className="text-violet-600" />
              Syntax and example
            </h3>

            <pre className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-7 text-emerald-300">
              <code>{lesson.syntax}</code>
            </pre>
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <h3 className="font-semibold text-blue-900">
              Understanding the example
            </h3>

            <p className="mt-2 text-sm leading-6 text-blue-800">
              {lesson.example}
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-4">
            <h3 className="flex items-center gap-2 font-semibold text-amber-900">
              <Lightbulb size={17} />
              Learning tip
            </h3>

            <p className="mt-2 text-sm leading-6 text-amber-800">
              {lesson.tip}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              onClick={goToPreviousLesson}
              disabled={lessonIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={16} />
              Previous
            </button>

            <button
              onClick={() =>
                toggleLessonComplete(lesson.id)
              }
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                isCompleted
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
              }`}
            >
              <Check size={16} />
              {isCompleted ? "Completed" : "Mark complete"}
            </button>

            <button
              onClick={goToNextLesson}
              disabled={
                lessonIndex === pythonLessons.length - 1
              }
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-slate-400">
          Lesson {lessonIndex + 1} of {pythonLessons.length}
        </div>
      </div>
    );
  }

  // --------------------------------
  // Individual DSA problem
  // --------------------------------

  if (problem && topic) {
    return (
      <div className="space-y-6">
        <button
          onClick={backToProblemList}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to {topic.title} problems
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
              DSA PRACTICE · {topic.title.toUpperCase()}
            </span>

            <DifficultyBadge difficulty={problem.difficulty} />
          </div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            {problem.title}
          </h1>

          <div className="mt-6">
            <h3 className="font-bold text-slate-900">
              Problem statement
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              {problem.description}
            </p>
          </div>

          <div className="mt-7">
            <h3 className="font-bold text-slate-900">
              Examples
            </h3>

            <div className="mt-3 space-y-4">
              {problem.examples.map((example, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Example {index + 1}
                  </p>

                  <div className="mt-3 space-y-2 text-sm">
                    <p>
                      <span className="font-semibold text-slate-700">
                        Input:
                      </span>{" "}
                      <code className="text-violet-700">
                        {example.input}
                      </code>
                    </p>

                    <p>
                      <span className="font-semibold text-slate-700">
                        Output:
                      </span>{" "}
                      <code className="text-emerald-700">
                        {example.output}
                      </code>
                    </p>

                    <p className="leading-6 text-slate-500">
                      {example.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <h3 className="font-bold text-slate-900">
              Constraints
            </h3>

            <ul className="mt-3 space-y-2">
              {problem.constraints.map((constraint, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-slate-600"
                >
                  <Circle
                    size={7}
                    className="mt-1.5 shrink-0 fill-violet-500 text-violet-500"
                  />
                  <code>{constraint}</code>
                </li>
              ))}
            </ul>
          </div>

          
          <div className="mt-7 rounded-xl border border-amber-100 bg-amber-50 p-5">
            <div className="flex items-center gap-2 font-bold text-amber-900">
              <Lightbulb size={19} />
              Need a hint?
            </div>

            <p className="mt-1 text-sm text-amber-700">
              Try solving the problem yourself first.
              Reveal hints one at a time when you get stuck.
            </p>

            {visibleHints > 0 && (
              <div className="mt-4 space-y-3">
                {problem.hints.slice(0, visibleHints).map((hint, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-amber-200 bg-white p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                      Hint {index + 1}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {hint}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-amber-700">
                {visibleHints} of {problem.hints.length} hints revealed
              </span>

              <button
                onClick={() =>
                  setVisibleHints((current) =>
                    Math.min(current + 1, problem.hints.length)
                  )
                }
                disabled={visibleHints >= problem.hints.length}
                className="rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {visibleHints >= problem.hints.length
                  ? "All hints revealed"
                  : visibleHints === 0
                    ? "Reveal first hint"
                    : "Reveal next hint"}
              </button>
            </div>
          </div>

          <div className="mt-7 rounded-xl border border-violet-100 bg-violet-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-violet-900">
              <Code2 size={18} />
              Your task
            </div>
            
          <div className="mt-7 rounded-xl border border-emerald-100 bg-emerald-50 p-5">
            <div className="flex items-center gap-2 font-bold text-emerald-900">
              <Code2 size={19} />
              Python Solution
            </div>

            <p className="mt-1 text-sm text-emerald-700">
              Tried solving it yourself? Reveal the reference
              solution and understand how it works.
            </p>

            <button
              onClick={() => setShowSolution((current) => !current)}
              className="mt-4 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              {showSolution ? "Hide Solution" : "Reveal Python Solution"}
            </button>

            {showSolution && (
              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="mb-3 font-semibold text-slate-800">
                    Reference implementation
                  </h3>

                  <pre className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-7 text-emerald-300">
                    <code>{problem.solution}</code>
                  </pre>
                </div>

                <div>
                  <h3 className="mb-3 font-semibold text-slate-800">
                    Step-by-step explanation
                  </h3>

                  <div className="space-y-3">
                    {problem.explanation.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-white p-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                          {index + 1}
                        </span>

                        <p className="text-sm leading-6 text-slate-700">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 font-semibold text-slate-800">
                    Complexity Analysis
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                        Time Complexity
                      </p>
                      <p className="mt-2 text-xl font-bold text-blue-900">
                        {problem.timeComplexity}
                      </p>
                    </div>

                    <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                        Space Complexity
                      </p>
                      <p className="mt-2 text-xl font-bold text-violet-900">
                        {problem.spaceComplexity}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

            <p className="mt-2 text-sm leading-6 text-violet-800">
              Try solving this problem in Python using your
              preferred code editor. Hints, solutions and
              progress tracking will be added in upcoming
              updates.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------
  // Arrays problem list
  // --------------------------------

  if (topic) {
    return (
      <div className="space-y-7">
        <button
          onClick={backToDsaTopics}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to DSA topics
        </button>

        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
            <Layers size={17} />
            DSA PRACTICE
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {topic.title}
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            {topic.description}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {["Easy", "Medium", "Hard"].map((level) => {
            const count = topic.problems.filter(
              (item) => item.difficulty === level
            ).length;

            return (
              <div
                key={level}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <p className="text-xs text-slate-400">
                  {level}
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {count}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Problem set
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Choose a problem and work through it at your pace.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            {topic.problems.length} problems
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {difficulties.map((level) => (
            <button
              key={level}
              onClick={() => setDifficultyFilter(level)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                difficultyFilter === level
                  ? "bg-violet-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:text-violet-700"
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredProblems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveProblem(item.id);
                setVisibleHints(0);
                setShowSolution(false);
              }}
              className="flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-violet-200 hover:shadow-sm sm:p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-sm font-bold text-violet-700">
                {topic.problems.indexOf(item) + 1}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-2">
                <DifficultyBadge difficulty={item.difficulty} />
                <ArrowRight
                  size={17}
                  className="text-slate-400"
                />
              </div>
            </button>
          ))}

          {filteredProblems.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              No problems found for this difficulty.
            </div>
          )}
        </div>
      </div>
    );
  }

  // --------------------------------
  // DSA topic library
  // --------------------------------

  if (activeSection === "dsa") {
    return (
      <div className="space-y-7">
        <button
          onClick={() => setActiveSection("home")}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to Python & Coding
        </button>

        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
            <Brain size={17} />
            PROBLEM SOLVING
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            DSA Practice
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Build problem-solving skills one topic at a time.
            Start with the fundamentals and gradually move
            towards advanced coding challenges.
          </p>
        </div>

        <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5">
          <div className="flex items-center gap-3">
            <Target className="text-violet-600" size={22} />

            <div>
              <h2 className="font-bold text-violet-900">
                Your first milestone
              </h2>

              <p className="mt-1 text-sm text-violet-700">
                Complete the Arrays problem set.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            Topics
          </h2>


          <button
            onClick={() => setActiveSection("complexity")}
            className="mb-4 w-full rounded-2xl border border-violet-200 bg-violet-50 p-5 text-left transition hover:border-violet-300 hover:shadow-sm sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-violet-600">
                <BookOpen size={24} />
              </div>

              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-violet-700">
                Introduction
              </span>
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Time & Space Complexity
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Understand Big-O notation and learn to analyse
              the efficiency of algorithms before solving DSA problems.
            </p>

            <div className="mt-5 flex items-center justify-end border-t border-violet-100 pt-4">
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-700">
                Start learning
                <ArrowRight size={16} />
              </span>
            </div>
          </button>

          <button
            onClick={() => openTopic("arrays")}
            className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Layers size={24} />
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Available
              </span>
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Arrays
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {arraysTopic.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <span className="flex items-center gap-2 text-xs text-slate-400">
                <ListChecks size={15} />
                {arraysTopic.problems.length} problems
              </span>

              <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600">
                Explore topic
                <ArrowRight size={16} />
              </span>
            </div>
          </button>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-slate-700">
            More topics coming next
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Strings, Searching, Sorting, Hash Maps, Two
            Pointers and more will be added progressively.
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------
  // Python lessons list
  // --------------------------------

  if (activeSection === "python") {
    return (
      <div className="space-y-7">
        <button
          onClick={() => setActiveSection("home")}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          Back to Python & Coding
        </button>

        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
            <Code2 size={17} />
            PYTHON LEARNING
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Learn Python
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Start with the fundamentals and gradually build
            the programming skills needed for DSA.
          </p>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                <Target size={14} />
                YOUR LEARNING JOURNEY
              </div>

              <h2 className="text-2xl font-bold">
                Python Fundamentals
              </h2>

              <p className="mt-2 text-sm text-violet-100">
                {completedCount} of {pythonLessons.length} lessons completed
              </p>
            </div>

            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Trophy size={22} />
              <span className="mt-1 text-lg font-bold">
                {lessonProgress}%
              </span>
            </div>
          </div>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: `${lessonProgress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Your lessons
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Complete each lesson at your own pace.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            {pythonLessons.length} lessons
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pythonLessons.map((item, index) => {
            const isCompleted = completedLessons.includes(
              item.id
            );

            return (
              <button
                key={item.id}
                onClick={() => setActiveLesson(item.id)}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <BookOpen size={21} />
                  </div>

                  {isCompleted ? (
                    <CheckCircle2
                      size={21}
                      className="text-emerald-500"
                    />
                  ) : (
                    <Circle
                      size={21}
                      className="text-slate-300"
                    />
                  )}
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  LESSON {index + 1}
                </p>

                <h3 className="mt-1 font-bold text-slate-900">
                  {item.title}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock3 size={13} />
                    {item.duration}
                  </span>

                  <span className="text-xs font-semibold text-violet-600">
                    {isCompleted ? "Review lesson" : "Start lesson"}
                    <ArrowRight
                      size={13}
                      className="ml-1 inline"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {completedCount === pythonLessons.length && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-center gap-2 font-bold text-emerald-800">
              <CheckCircle2 size={20} />
              Python fundamentals completed!
            </div>

            <p className="mt-2 text-sm text-emerald-700">
              You've completed the introductory learning path.
              You're ready to move towards DSA.
            </p>
          </div>
        )}
      </div>
    );
  }

  // --------------------------------
  // Python & Coding home
  // --------------------------------

  return (
    <div className="space-y-7">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to dashboard
      </button>

      <div>
        <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
          <Code2 size={17} />
          PYTHON & CODING
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Build your coding skills
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Learn Python from the ground up, then apply what
          you learn through structured DSA practice.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <button
          onClick={openPythonLearning}
          className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <BookOpen size={27} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Python Learning
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Learn Python syntax, data types, conditions,
            loops, functions and other fundamentals.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-400">
              {completedCount}/{pythonLessons.length} lessons completed
            </span>

            <span className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600">
              Continue learning
              <ArrowRight size={16} />
            </span>
          </div>
        </button>

        <button
          onClick={openDsaPractice}
          className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Brain size={27} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            DSA Practice
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Solve coding problems topic by topic. Start
            with arrays and gradually develop your
            problem-solving skills.
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-400">
              {arraysTopic.problems.length} problems available
            </span>

            <span className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">
              Explore problems
              <ArrowRight size={16} />
            </span>
          </div>
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Target size={21} className="text-violet-600" />

          <h3 className="font-bold text-slate-900">
            Your learning path
          </h3>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={20}
              className="mt-0.5 text-emerald-500"
            />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Python Fundamentals
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Build a foundation in the language.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Circle
              size={20}
              className="mt-0.5 text-violet-500"
            />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                DSA and Problem Solving
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Apply Python to real coding challenges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
