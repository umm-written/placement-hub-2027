
import { useEffect, useState } from "react";

import { pythonLessons } from "../data/pythonLessons";
import { dsaTopics, getDsaTopic } from "../data/dsa/topics";
import DsaProblemView from "./python-coding/DsaProblemView";
import PythonLessonView from "./python-coding/PythonLessonView";
import ComplexityLesson from "./python-coding/ComplexityLesson";
import DsaTopicView from "./python-coding/DsaTopicView";
import DsaHome from "./python-coding/DsaHome";
import PythonLearning from "./python-coding/PythonLearning";
import PythonHome from "./python-coding/PythonHome";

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

  const topic = activeTopic
    ? getDsaTopic(activeTopic)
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

  const totalDsaProblems = dsaTopics.reduce(
    (total, item) => total + item.problems.length,
    0
  );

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
  // DSA problem list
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
      <DsaHome
        topics={dsaTopics}
        onBack={() => setActiveSection("home")}
        onOpenComplexity={() => setActiveSection("complexity")}
        onOpenTopic={openTopic}
      />
    );
  }

  // --------------------------------
  // Python lessons list
  // --------------------------------

  if (activeSection === "python") {
    return (
      <PythonLearning
        pythonLessons={pythonLessons}
        completedLessons={completedLessons}
        completedCount={completedCount}
        lessonProgress={lessonProgress}
        onBack={() => setActiveSection("home")}
        onSelectLesson={(lessonId) => setActiveLesson(lessonId)}
      />
    );
  }

  // --------------------------------
  // Python & Coding home
  // --------------------------------

  return (
    <PythonHome
      onBack={onBack}
      onOpenPythonLearning={openPythonLearning}
      onOpenDsaPractice={openDsaPractice}
      completedCount={completedCount}
      pythonLessons={pythonLessons}
      totalDsaProblems={totalDsaProblems}
    />
  );
}
