
import { useEffect, useState } from "react";

import {
  getToday,
  loadProgress,
  saveProgress,
  formatDuration,
  refreshProgressDate,
} from "../utils/storage";

function generateTaskId() {
  if (
    typeof crypto !== "undefined" &&
    crypto.randomUUID
  ) {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;
}

function applyXpTransaction(
  progress,
  { type, amount, referenceId = null, description }
) {
  const currentXp = Number(progress.xp) || 0;

  // Prevent XP from going below zero.
  const appliedAmount = amount < 0
    ? -Math.min(currentXp, Math.abs(amount))
    : amount;

  if (appliedAmount === 0) {
    return progress;
  }

  const transaction = {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `xp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    type,
    amount: appliedAmount,
    timestamp: new Date().toISOString(),
    referenceId,
    description,
  };

  return {
    ...progress,
    xp: currentXp + appliedAmount,
    xpTransactions: [
      ...(progress.xpTransactions || []),
      transaction,
    ],
  };
}

export default function useProgress() {
  const [progress, setProgress] = useState(() =>
    loadProgress()
  );

  // Persist progress whenever it changes.
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Detect a new calendar day, including when the app
  // remains open across midnight.
  useEffect(() => {
    function checkDate() {
      setProgress(current =>
        refreshProgressDate(current)
      );
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        checkDate();
      }
    }

    window.addEventListener("focus", checkDate);
    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    // Also check periodically while the app stays open.
    const intervalId = setInterval(checkDate, 60 * 1000);

    return () => {
      window.removeEventListener("focus", checkDate);
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
      clearInterval(intervalId);
    };
  }, []);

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
    setProgress(current => {
      const claimedIds = current.claimedTaskIds || [];
      const wasClaimed = claimedIds.includes(id);

      const task = current.tasks.find(
        item => item.id === id
      );

      let updated = current;

      if (wasClaimed && task) {
        updated = applyXpTransaction(current, {
          type: "task_deleted",
          amount: -15,
          referenceId: id,
          description: `Reversed XP: deleted task "${task.title}"`,
        });
      }

      return {
        ...updated,

        tasks: updated.tasks.filter(
          task => task.id !== id
        ),

        claimedTaskIds: claimedIds.filter(
          claimedId => claimedId !== id
        ),
      };
    });
  }

  // Complete or uncomplete a task.
  function toggleTask(id) {
    setProgress(current => {
      const refreshed = refreshProgressDate(current);

      const task = refreshed.tasks.find(
        item => item.id === id
      );

      if (!task) return refreshed;

      const isCompleting = !task.done;
      const claimedIds = refreshed.claimedTaskIds || [];
      const alreadyClaimed = claimedIds.includes(id);

      let updated = refreshed;
      let updatedClaimedIds = claimedIds;

      if (isCompleting && !alreadyClaimed) {
        updated = applyXpTransaction(refreshed, {
          type: "task_completed",
          amount: 15,
          referenceId: id,
          description: `Completed task: ${task.title}`,
        });

        updatedClaimedIds = [...claimedIds, id];
      }

      if (!isCompleting && alreadyClaimed) {
        updated = applyXpTransaction(refreshed, {
          type: "task_uncompleted",
          amount: -15,
          referenceId: id,
          description: `Reversed XP: ${task.title} marked incomplete`,
        });

        updatedClaimedIds = claimedIds.filter(
          claimedId => claimedId !== id
        );
      }

      return {
        ...updated,

        tasks: updated.tasks.map(item =>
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

        claimedTaskIds: updatedClaimedIds,
      };
    });
  }

  // Add actual study time to a task.
  function addTaskStudyTime(id, seconds) {
    const duration = Number(seconds);

    if (!Number.isFinite(duration) || duration <= 0) {
      return;
    }

    const minutes = duration / 60;

    setProgress(current => {
      const refreshed = refreshProgressDate(current);

      return {
        ...refreshed,

        tasks: refreshed.tasks.map(task =>
          task.id === id
            ? {
                ...task,
                actualMinutes:
                  (Number(task.actualMinutes) || 0) + minutes,
              }
            : task
        ),
      };
    });
  }


  // Record partial focus time without awarding XP or streak credit.
  function recordPartialFocusTime(seconds, taskId = null) {
    const duration = Number(seconds);

    if (!Number.isFinite(duration) || duration <= 0) {
      return;
    }

    setProgress(current => {
      const today = getToday();
      const refreshed = refreshProgressDate(current, today);

      return {
        ...refreshed,

        totalSeconds:
          (refreshed.totalSeconds || 0) + duration,

        todaySeconds:
          (refreshed.todaySeconds || 0) + duration,

        tasks: refreshed.tasks.map(task =>
          task.id === taskId
            ? {
                ...task,
                actualMinutes:
                  (Number(task.actualMinutes) || 0) + duration / 60,
              }
            : task
        ),
      };
    });
  }

  // Record a completed focus session.
  function completeFocusSession(seconds, taskId = null) {
    const duration = Number(seconds);

    if (!Number.isFinite(duration) || duration <= 0) {
      return;
    }

    setProgress(current => {
      const today = getToday();
      const refreshed = refreshProgressDate(current, today);

      const updated = applyXpTransaction(refreshed, {
        type: "focus_session_completed",
        amount: 25,
        referenceId: taskId,
        description: "Completed a 25-minute focus session",
      });

      return {
        ...updated,

        totalSeconds:
          (refreshed.totalSeconds || 0) + duration,

        todaySeconds:
          (refreshed.todaySeconds || 0) + duration,

        tasks: updated.tasks.map(task =>
          task.id === taskId
            ? {
                ...task,
                actualMinutes:
                  (Number(task.actualMinutes) || 0) + duration / 60,
              }
            : task
        ),

        completedDates: (
          refreshed.completedDates || []
        ).includes(today)
          ? refreshed.completedDates
          : [...(refreshed.completedDates || []), today],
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
    tasks: todayTasks,
    allTasks: progress.tasks,

    totalSeconds,
    todaySeconds,
    hours,
    minutes,
    wallet,

    xp: progress.xp || 0,
    xpTransactions: progress.xpTransactions || [],
    streak: calculateStreak(),

    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    addTaskStudyTime,
    recordPartialFocusTime,
    completeFocusSession,
  };
}
