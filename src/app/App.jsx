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
    const savedSection = localStorage.getItem("placement-hub-active-section-v1");
    return navigation.some((item) => item.name === savedSection) ? savedSection : "Dashboard";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    tasks, allTasks, totalSeconds, todaySeconds, wallet, xp, streak,
    addTask, updateTask, deleteTask, toggleTask, recordPartialFocusTime, completeFocusSession,
  } = useProgress();

  useEffect(() => {
    localStorage.setItem("placement-hub-active-section-v1", active);
  }, [active]);

  return (
    <div className="ph-shell min-h-screen">
      <Sidebar active={active} setActive={setActive} open={menuOpen} setOpen={setMenuOpen} />
      <main className="ph-main min-h-screen lg:pl-[258px]">
        <header className="ph-topbar sticky top-0 z-30 flex h-[68px] items-center gap-4 border-b px-5 sm:px-8">
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open navigation menu">
            <Menu size={20} />
          </button>
          <div className="min-w-0">
            <p className="ph-eyebrow hidden sm:block">Placement Hub / Workspace</p>
            <span className="text-sm font-semibold text-slate-800">{active}</span>
          </div>
          <div className="ml-auto hidden items-center gap-2 text-xs text-slate-500 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Your progress is saved on this device
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 xl:px-10">
          {active === "Dashboard" && <Dashboard tasks={tasks} allTasks={allTasks} toggleTask={toggleTask} totalSeconds={totalSeconds} todaySeconds={todaySeconds} wallet={wallet} xp={xp} streak={streak} onSessionComplete={completeFocusSession} onSessionPartial={recordPartialFocusTime} />}
          {active === "Daily Plan" && <DailyPlan tasks={allTasks} addTask={addTask} updateTask={updateTask} deleteTask={deleteTask} toggleTask={toggleTask} />}
          {active === "Aptitude" && <AptitudeModule onBack={() => setActive("Dashboard")} />}
          {active === "Python & Coding" && <PythonCodingModule onBack={() => setActive("Dashboard")} />}
          <footer className="mt-14 flex flex-col gap-2 border-t border-slate-200 py-6 text-center text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <span>Made with care, one step at a time.</span><span>Placement Hub 2027 · Your journey, your pace.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
