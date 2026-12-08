
import { useEffect, useState } from "react";
import {
  getToday,
  loadProgress,
  saveProgress,
} from "../utils/storage";

export default function useProgress(initialTasks) {
  const [progress, setProgress] = useState(() =>
    loadProgress(initialTasks)
  );

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  function toggleTask(id) {
    setProgress(current => {
      const task = current.tasks.find(item => item.id === id);

      if (!task) return current;

      const isCompleting = !task.done;

      return {
        ...current,

        tasks: current.tasks.map(item =>
          item.id === id
            ? { ...item, done: isCompleting }
            : item
        ),

        xp: Math.max(
          0,
          (current.xp || 0) + (isCompleting ? 15 : -15)
        ),

        claimedTaskIds: isCompleting
          ? [
              ...(current.claimedTaskIds || []).filter(
                claimedId => claimedId !== id
              ),
              id,
            ]
          : (current.claimedTaskIds || []).filter(
              claimedId => claimedId !== id
            ),
      };
    });
  }
  function completeFocusSession(seconds) {
    setProgress(current => {
      const today = getToday();

      return {
        ...current,

        // Lifetime focused study time
        totalSeconds: (current.totalSeconds || 0) + seconds,

        // Today's focused study time
        todaySeconds: (current.todaySeconds || 0) + seconds,

        // Reward for completing a focus session
        xp: (current.xp || 0) + 25,

        // Record the date for streak calculation
        completedDates: (current.completedDates || []).includes(today)
          ? current.completedDates
          : [...(current.completedDates || []), today],
      };
    });
  }

  const totalSeconds = progress.totalSeconds || 0;
  const todaySeconds = progress.todaySeconds || 0;

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  // ₹10 for every completed hour of lifetime focused study
  const wallet = hours * 10;

  function calculateStreak() {
    const dates = new Set(progress.completedDates || []);
    const today = getToday();

    const cursor = new Date(`${today}T12:00:00`);

    // If no session has been completed today,
    // continue counting from yesterday.
    if (!dates.has(today)) {
      cursor.setDate(cursor.getDate() - 1);
    }

    let streak = 0;

    while (true) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, "0");
      const day = String(cursor.getDate()).padStart(2, "0");

      const date = `${year}-${month}-${day}`;

      if (!dates.has(date)) break;

      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
  }

  return {
    tasks: progress.tasks,

    totalSeconds,
    todaySeconds,

    hours,
    minutes,

    wallet,
    xp: progress.xp || 0,
    streak: calculateStreak(),

    toggleTask,
    completeFocusSession,
  };
}
