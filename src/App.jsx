
import { useState, useEffect } from "react";
import { BookOpen, Menu } from "lucide-react";

import AptitudeModule from "./components/AptitudeModule";
import useProgress from "./hooks/useProgress";
import DailyPlan from "./components/DailyPlan";
import PythonCodingModule from "./components/PythonCodingModule";
import Sidebar from "./components/layout/Sidebar";
import navigation from "./components/layout/navigation";
import Dashboard from "./components/dashboard/Dashboard";
import Rewards from "./components/rewards/Rewards";

function PlaceholderPage({ name }) {
  const item = navigation.find((item) => item.name === name);
  const Icon = item?.icon || BookOpen;

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
        <Icon size={30} />
      </div>

      <h2 className="text-2xl font-bold text-slate-900">
        {name}
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
        We're building this section next. Your learning
        materials and progress tracker will live here.
      </p>

      <span className="mt-5 rounded-full bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-700">
        Coming soon
      </span>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState(() => {
  const savedSection = localStorage.getItem(
    "placement-hub-active-section-v1"
  );

  return navigation.some(
    (item) => item.name === savedSection
  )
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
    xpTransactions,
    streak,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    recordPartialFocusTime,
    completeFocusSession,
  } = useProgress();

  useEffect(() => {
  localStorage.setItem(
    "placement-hub-active-section-v1",
    active
  );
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
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              className="text-slate-600 lg:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>

            <span className="text-sm font-semibold text-slate-700">
              {active}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-400 sm:block">
              Your placement journey · 2027
            </span>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
              S
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-5 sm:p-8">
          {active === "Dashboard" ? (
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
          ) : active === "Daily Plan" ? (
            <DailyPlan
              tasks={allTasks}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              toggleTask={toggleTask} 
            />
          ) : active === "Aptitude" ? (
            <AptitudeModule onBack={() => setActive("Dashboard")} />
          ) : active === "Python & Coding" ? (
            <PythonCodingModule onBack={() => setActive("Dashboard")} />
          ) : active === "Rewards" ? (
            <Rewards xp={xp} xpTransactions={xpTransactions} />
          ) : (
            <PlaceholderPage name={active} />
          )}

          <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
            Made with care, one step at a time. ✨
          </footer>
        </div>
      </main>
    </div>
  );
}
