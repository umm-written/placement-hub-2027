
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  Target,
  Trophy,
  Brain,
  Layers,
  ListChecks,
} from "lucide-react";

import { pythonLessons } from "../data/pythonLessons";
import { arraysTopic } from "../data/dsa/arrays";
import DsaProblemView from "./python-coding/DsaProblemView";
import PythonLessonView from "./python-coding/PythonLessonView";
import ComplexityLesson from "./python-coding/ComplexityLesson";
import DsaTopicView from "./python-coding/DsaTopicView";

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
      <ComplexityLesson
        onBack={() => setActiveSection("dsa")}
        onStartArrays={() => {
          setActiveSection("dsa");
          openTopic("arrays");
        }}
      />
    );
  }

  // --------------------------------
  // Individual Python lesson
  // --------------------------------

  if (lesson) {
    const isCompleted = completedLessons.includes(lesson.id);

    return (
      <PythonLessonView
        lesson={lesson}
        lessonIndex={lessonIndex}
        totalLessons={pythonLessons.length}
        isCompleted={isCompleted}
        onBack={() => setActiveLesson(null)}
        onPrevious={goToPreviousLesson}
        onNext={goToNextLesson}
        onToggleComplete={() => toggleLessonComplete(lesson.id)}
      />
    );
  }

  // --------------------------------
  // Individual DSA problem
  // --------------------------------

  if (problem && topic) {
    return (
      <DsaProblemView
        topic={topic}
        problem={problem}
        onBack={backToProblemList}
        visibleHints={visibleHints}
        setVisibleHints={setVisibleHints}
        showSolution={showSolution}
        setShowSolution={setShowSolution}
      />
    );
  }

  // --------------------------------
  // Arrays problem list
  // --------------------------------

  if (topic) {
    return (
      <DsaTopicView
        topic={topic}
        difficulties={difficulties}
        difficultyFilter={difficultyFilter}
        onDifficultyChange={setDifficultyFilter}
        filteredProblems={filteredProblems}
        onSelectProblem={(problemId) => {
          setActiveProblem(problemId);
          setVisibleHints(0);
          setShowSolution(false);
        }}
        onBack={backToDsaTopics}
      />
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
