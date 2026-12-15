import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import AptitudeModule from "../components/aptitude/AptitudeModule";
import DailyPlan from "../components/daily-plan/DailyPlan";
import PythonCodingModule from "../components/python-coding/PythonCodingModule";
import Sidebar from "../components/layout/Sidebar";
import navigation from "../components/layout/navigation";
import Dashboard from "../components/dashboard/Dashboard";
import useProgress from "../hooks/useProgress";

export default function App() {
  const [active, setActive] = useState(() => {
    const savedSection = localStorage.getItem(
      "placement-hub-active-section-v1"
    );

    return navigation.some((item) => item.name === savedSection)
      ? savedSection
      : "Dashboard";
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const {
    tasks,
    allTasks,
    totalSeconds,
    todaySeconds,
    wallet,
    xp,
    streak,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    recordPartialFocusTime,
    completeFocusSession,
  } = useProgress();

  useEffect(() => {
    localStorage.setItem("placement-hub-active-section-v1", active);
  }, [active]);

  return (
    <div className="min-h-screen bg-[#f8f8fc]">
      <Sidebar
        active={active}
        setActive={setActive}
        open={menuOpen}
        setOpen={setMenuOpen}
      />

      <main className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-100 bg-white/90 px-5 backdrop-blur-md sm:px-8">
          <button
            className="text-slate-600 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>

          <span className="text-sm font-semibold text-slate-700">
            {active}
          </span>
        </header>

        <div className="mx-auto max-w-7xl p-5 sm:p-8">
          {active === "Dashboard" && (
            <Dashboard
              tasks={tasks}
              allTasks={allTasks}
              toggleTask={toggleTask}
              totalSeconds={totalSeconds}
              todaySeconds={todaySeconds}
              wallet={wallet}
              xp={xp}
              streak={streak}
              onSessionComplete={completeFocusSession}
              onSessionPartial={recordPartialFocusTime}
            />
          )}

          {active === "Daily Plan" && (
            <DailyPlan
              tasks={allTasks}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
            />
          )}

          {active === "Aptitude" && (
            <AptitudeModule onBack={() => setActive("Dashboard")} />
          )}

          {active === "Python & Coding" && (
            <PythonCodingModule onBack={() => setActive("Dashboard")} />
          )}

          <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
            Made with care, one step at a time.
          </footer>
        </div>
      </main>
    </div>
  );
}
