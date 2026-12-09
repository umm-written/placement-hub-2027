import { useEffect, useState } from "react";

import {
  getToday,
  loadProgress,
  saveProgress,
  formatDuration,
} from "../utils/storage";

function generateTaskId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;
}

export default function useProgress() {
  const [progress, setProgress] = useState(() =>
    loadProgress()
  );

  // Persist changes automatically.
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Add a manually created task.
  function addTask({
    title,
    category,
    description = "",
    estimatedMinutes,
    date = getToday(),
  }) {
    const duration = Number(estimatedMinutes);

    if (
      !title?.trim() ||
      !category ||
      !Number.isFinite(duration) ||
      duration <= 0
    ) {
      return false;
    }

    const task = {
      id: generateTaskId(),
      title: title.trim(),
      category,
      description: description.trim(),
      estimatedMinutes: duration,
      actualMinutes: 0,
      date,
      done: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
      time: formatDuration(duration),
    };

    setProgress(current => ({
      ...current,
      tasks: [...current.tasks, task],
    }));

    return true;
  }

  // Edit an existing task.
  function updateTask(id, updates) {
    setProgress(current => ({
      ...current,

      tasks: current.tasks.map(task => {
        if (task.id !== id) {
          return task;
        }

        const updated = {
          ...task,
          ...updates,
        };

        if (updates.title !== undefined) {
          updated.title = updates.title.trim();
        }

        if (updates.description !== undefined) {
          updated.description = updates.description.trim();
        }

        if (updates.estimatedMinutes !== undefined) {
          updated.estimatedMinutes = Number(
            updates.estimatedMinutes
          );

          updated.time = formatDuration(
            updated.estimatedMinutes
          );
        }

        return updated;
      }),
    }));
  }

  // Delete a task.
  function deleteTask(id) {
    setProgress(current => ({
      ...current,

      tasks: current.tasks.filter(
        task => task.id !== id
      ),
    }));
  }

  // Complete or uncomplete a task.
  function toggleTask(id) {
    setProgress(current => {
      const task = current.tasks.find(
        item => item.id === id
      );

      if (!task) {
        return current;
      }

      const isCompleting = !task.done;

      const claimedIds = current.claimedTaskIds || [];
      const alreadyClaimed = claimedIds.includes(id);

      let updatedClaimedIds = claimedIds;
      let updatedXp = current.xp || 0;

      if (isCompleting && !alreadyClaimed) {
        updatedXp += 15;
        updatedClaimedIds = [...claimedIds, id];
      }

      if (!isCompleting && alreadyClaimed) {
        updatedXp = Math.max(0, updatedXp - 15);

        updatedClaimedIds = claimedIds.filter(
          claimedId => claimedId !== id
        );
      }

      return {
        ...current,

        tasks: current.tasks.map(item =>
          item.id === id
            ? {
                ...item,
                done: isCompleting,
                completedAt: isCompleting
                  ? new Date().toISOString()
                  : null,
              }
            : item
        ),

        xp: updatedXp,
        claimedTaskIds: updatedClaimedIds,
      };
    });
  }

  // Add actual study time to a task.
  function addTaskStudyTime(id, seconds) {
    const minutes = Number(seconds) / 60;

    if (!Number.isFinite(minutes) || minutes <= 0) {
      return;
    }

    setProgress(current => ({
      ...current,

      tasks: current.tasks.map(task =>
        task.id === id
          ? {
              ...task,
              actualMinutes:
                (Number(task.actualMinutes) || 0) + minutes,
            }
          : task
      ),
    }));
  }

  // Record a completed focus session.
  function completeFocusSession(seconds) {
    const duration = Number(seconds);

    if (!Number.isFinite(duration) || duration <= 0) {
      return;
    }

    setProgress(current => {
      const today = getToday();

      return {
        ...current,

        totalSeconds:
          (current.totalSeconds || 0) + duration,

        todaySeconds:
          (current.date === today
            ? current.todaySeconds || 0
            : 0) + duration,

        xp: (current.xp || 0) + 25,

        completedDates: (
          current.completedDates || []
        ).includes(today)
          ? current.completedDates
          : [...(current.completedDates || []), today],

        date: today,
      };
    });
  }

  // Only today's tasks appear on the Dashboard.
  const todayTasks = progress.tasks.filter(
    task => task.date === getToday()
  );

  const totalSeconds = progress.totalSeconds || 0;
  const todaySeconds = progress.date === getToday()
    ? progress.todaySeconds || 0
    : 0;

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  // ₹10 for every completed hour of lifetime focus time.
  const wallet = hours * 10;

  function calculateStreak() {
    const dates = new Set(progress.completedDates || []);
    const today = getToday();

    const cursor = new Date(`${today}T12:00:00`);

    if (!dates.has(today)) {
      cursor.setDate(cursor.getDate() - 1);
    }

    let streak = 0;

    while (true) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, "0");
      const day = String(cursor.getDate()).padStart(2, "0");

      const date = `${year}-${month}-${day}`;

      if (!dates.has(date)) {
        break;
      }

      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
  }

  return {
    // Today's tasks for the existing Dashboard.
    tasks: todayTasks,

    // All tasks, including completed historical tasks.
    allTasks: progress.tasks,

    totalSeconds,
    todaySeconds,
    hours,
    minutes,
    wallet,

    xp: progress.xp || 0,
    streak: calculateStreak(),

    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    addTaskStudyTime,
    completeFocusSession,
  };
}