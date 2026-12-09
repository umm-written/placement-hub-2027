const STORAGE_KEY = "placement-hub-progress-v1";

export function getToday() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDuration(minutes) {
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

// Converts older task records into the new task structure.
function migrateTask(task, fallbackDate) {
  const estimatedMinutes =
    Number(task.estimatedMinutes) ||
    Number.parseInt(task.time, 10) ||
    0;

  return {
    ...task,
    id: task.id ?? crypto.randomUUID(),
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

    // Migrate existing tasks without losing their progress.
    const tasks = (Array.isArray(data.tasks) ? data.tasks : [])
      .map(task => migrateTask(task, previousDate));

    // Automatically carry unfinished tasks forward.
    // Completed tasks retain their original dates as history.
    const updatedTasks = tasks.map(task => {
      if (!task.done && task.date < today) {
        return {
          ...task,
          date: today,
        };
      }

      return task;
    });

    const isNewDay = previousDate !== today;

    return {
      ...createInitialProgress(),
      ...data,

      date: today,
      tasks: updatedTasks,

      todaySeconds: isNewDay
        ? 0
        : Number(data.todaySeconds) || 0,

      totalSeconds: Number(data.totalSeconds) || 0,

      xp: needsXpMigration
        ? 0
        : Number(data.xp) || 0,

      xpMigrationV2: true,

      completedDates: Array.isArray(data.completedDates)
        ? data.completedDates
        : [],

      claimedTaskIds: Array.isArray(data.claimedTaskIds)
        ? data.claimedTaskIds
        : [],
    };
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

export { formatDuration };