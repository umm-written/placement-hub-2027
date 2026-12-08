
const STORAGE_KEY = "placement-hub-progress-v1";

export function getToday() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function loadProgress(initialTasks) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return createInitialProgress(initialTasks);
    }

    const data = JSON.parse(saved);
    const needsXpMigration = data.xpMigrationV2 !== true;

    // New day: reset daily progress, preserve lifetime progress.
    if (data.date !== getToday()) {
      return {
        ...data,
        date: getToday(),
        todaySeconds: 0,
        xp: needsXpMigration ? 0 : (data.xp || 0),
        xpMigrationV2: true,
        tasks: initialTasks.map(task => ({
          ...task,
          done: false,
        })),
        claimedTaskIds: [],
      };
    }

    return {
      ...createInitialProgress(initialTasks),
      ...data,
      todaySeconds: data.todaySeconds || 0,
      totalSeconds: data.totalSeconds || 0,
      xp: needsXpMigration ? 0 : (data.xp || 0),
      xpMigrationV2: true,
      completedDates: data.completedDates || [],
      claimedTaskIds: data.claimedTaskIds || [],
    };
  } catch (error) {
    console.error("Could not load progress:", error);
    return createInitialProgress(initialTasks);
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

function createInitialProgress(initialTasks) {
  return {
    date: getToday(),
    tasks: initialTasks.map(task => ({
      ...task,
      done: false,
    })),
    todaySeconds: 0,
    totalSeconds: 0,
    xp: 0,
    xpMigrationV2: true,
    completedDates: [],
    claimedTaskIds: [],
  };
}
