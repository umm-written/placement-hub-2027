
const STORAGE_KEY = "placement-hub-progress-v1";

export function getToday() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatDuration(minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) {
    return "0 min";
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes > 0
    ? `${hours}h ${remainingMinutes}m`
    : `${hours}h`;
}

function generateTaskId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;
}

// Converts older task records into the current structure.
function migrateTask(task, fallbackDate) {
  const estimatedMinutes =
    Number(task.estimatedMinutes) ||
    Number.parseInt(task.time, 10) ||
    0;

  return {
    ...task,
    id: task.id ?? generateTaskId(),
    title: task.title || "Untitled task",
    category: task.category || "Other",
    description: task.description || "",
    estimatedMinutes,
    actualMinutes: Number(task.actualMinutes) || 0,
    date: task.date || fallbackDate,
    done: Boolean(task.done),
    createdAt: task.createdAt || new Date().toISOString(),
    completedAt: task.completedAt || null,
    time: formatDuration(estimatedMinutes),
  };
}

function createOpeningXpTransaction(amount) {
  return {
    id: `xp-opening-${Date.now()}`,
    type: "opening_balance",
    amount,
    timestamp: new Date().toISOString(),
    referenceId: null,
    description: "Existing XP balance",
  };
}

function createInitialProgress() {
  return {
    date: getToday(),
    tasks: [],
    todaySeconds: 0,
    totalSeconds: 0,
    xp: 0,
    xpMigrationV2: true,
    completedDates: [],
    claimedTaskIds: [],
    xpTransactions: [],
  };
}

/**
 * Moves unfinished past tasks to today.
 *
 * Completed tasks keep their original dates.
 * Future tasks are left untouched.
 * Running this repeatedly on the same date is safe.
 */
export function carryForwardTasks(tasks, today = getToday()) {
  return tasks.map(task => {
    if (!task.done && task.date < today) {
      return {
        ...task,
        date: today,
      };
    }

    return task;
  });
}

/**
 * Updates daily progress when the calendar date changes.
 * Lifetime statistics and completed task history are preserved.
 */
export function refreshProgressDate(progress, today = getToday()) {
  if (progress.date === today) {
    return progress;
  }

  return {
    ...progress,
    date: today,
    todaySeconds: 0,
    tasks: carryForwardTasks(progress.tasks || [], today),
  };
}

export function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return createInitialProgress();
    }

    const data = JSON.parse(saved);
    const today = getToday();

    const needsXpMigration = data.xpMigrationV2 !== true;
    const previousDate = data.date || today;

    // Migrate older task records.
    const tasks = (
      Array.isArray(data.tasks) ? data.tasks : []
    ).map(task => migrateTask(task, previousDate));

    const progress = {
      ...createInitialProgress(),
      ...data,

      tasks,

      totalSeconds: Number(data.totalSeconds) || 0,

      xp: needsXpMigration
        ? 0
        : Number(data.xp) || 0,

      xpMigrationV2: true,

      completedDates: Array.isArray(data.completedDates)
        ? data.completedDates
        : [],

      xpTransactions: Array.isArray(data.xpTransactions)
  ? data.xpTransactions
  : (Number(data.xp) > 0 && !needsXpMigration
      ? [createOpeningXpTransaction(Number(data.xp))]
      : []),
      claimedTaskIds: Array.isArray(data.claimedTaskIds)
        ? data.claimedTaskIds
        : [],
    };

    // Handle one or multiple missed calendar days.
    return refreshProgressDate(progress, today);
  } catch (error) {
    console.error("Could not load progress:", error);
    return createInitialProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(progress)
    );
  } catch (error) {
    console.error("Could not save progress:", error);
  }
}
