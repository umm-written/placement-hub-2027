
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Brain,
  Code2,
  GraduationCap,
  FolderKanban,
  Trophy,
  Settings,
  Clock3,
  Flame,
  Wallet,
  ChevronRight,
  Play,
  CheckCircle2,
  Circle,
  Sparkles,
  Target,
  Menu,
  X,
  Zap,
  Coffee,
} from "lucide-react";

import StudyTimer from "./components/StudyTimer";
import AptitudeModule from "./components/AptitudeModule";
import useProgress from "./hooks/useProgress";
import DailyPlan from "./components/DailyPlan";
import PythonCodingModule from "./components/PythonCodingModule";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Daily Plan", icon: CalendarDays },
  { name: "Aptitude", icon: Brain },
  { name: "Python & Coding", icon: Code2 },
  { name: "Semester", icon: GraduationCap },
  { name: "Projects", icon: FolderKanban },
  { name: "Rewards", icon: Trophy },
];

function Sidebar({ active, setActive, open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white p-5 transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Sparkles size={21} />
            </div>

            <div>
              <h1 className="font-bold text-slate-900">
                Placement Hub
              </h1>
              <p className="text-xs text-slate-400">
                Your journey, your pace.
              </p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="flex-1 space-y-1">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => {
                setActive(name);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                active === name
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon size={19} />
              {name}

              {active === name && (
                <ChevronRight size={16} className="ml-auto" />
              )}
            </button>
          ))}
        </nav>

        <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-4 text-white">
          <Sparkles size={20} className="mb-3" />
          <p className="font-semibold">Small steps count.</p>

          <p className="mt-1 text-xs leading-relaxed text-violet-100">
            You don't need to be perfect. Just keep showing up.
          </p>
        </div>

        <button className="mt-5 flex items-center gap-3 px-3 py-2 text-sm text-slate-500">
          <Settings size={18} />
          Settings
        </button>
      </aside>
    </>
  );
}

function StatCard({ icon: Icon, label, value, note, color }) {
  const colors = {
    violet: "bg-violet-50 text-violet-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5">
      <div
        className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${colors[color]}`}
      >
        <Icon size={20} />
      </div>

      <p className="text-sm text-slate-500">{label}</p>

      <h3 className="mt-1 text-2xl font-bold text-slate-900">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">{note}</p>
    </div>
  );
}

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return `${hours}h ${minutes}m`;
}

function Dashboard({
  tasks,
  toggleTask,
  totalSeconds,
  todaySeconds,
  wallet,
  xp,
  streak,
  onSessionComplete,
}) {
  const completed = tasks.filter((task) => task.done).length;

  const progress =
    tasks.length > 0
      ? Math.round((completed / tasks.length) * 100)
      : 0;

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="space-y-7">
      {/* Welcome section */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-violet-600">
            {today}
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Hey there!{" "}
            <span className="text-violet-600">
              You've got this.
            </span>{" "}
            ✨
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            A little progress today is a big step forward.
          </p>
        </div>

        <div className="rounded-xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
          <span className="font-semibold text-slate-800">
            TCS NQT
          </span>

          <span className="mx-2 text-slate-300">•</span>
          January 2027
        </div>
      </div>

      {/* Focus banner */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-violet-600 to-indigo-600 p-6 text-white sm:p-8">
        <div className="relative z-10 max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            <Target size={14} />
            YOUR FOCUS FOR TODAY
          </div>

          <h3 className="text-2xl font-bold sm:text-3xl">
            One task at a time.
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-violet-100">
            Complete your first learning session. You don't
            have to finish everything today.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("daily-tasks")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
          >
            <Play size={16} fill="currentColor" />
            Start my day
          </button>
        </div>

        <Sparkles
          className="absolute -right-4 -top-8 h-52 w-52 text-white/10"
          strokeWidth={1}
        />

        <div className="absolute bottom-5 right-8 hidden rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm sm:block">
          <Zap size={34} className="text-yellow-200" />

          <p className="mt-2 text-xs text-violet-100">
            Every small win matters.
          </p>
        </div>
      </div>

      {/* Focus timer */}

      <StudyTimer onSessionComplete={onSessionComplete} />

      {/* Statistics */}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          icon={Clock3}
          label="Study time today"
          value={formatTime(todaySeconds)}
          note="Daily target: 2 hours"
          color="violet"
        />

        <StatCard
          icon={Flame}
          label="Current streak"
          value={`${streak} days`}
          note="Keep showing up"
          color="orange"
        />

        <StatCard
          icon={Wallet}
          label="Study wallet"
          value={`₹${wallet}`}
          note={`Lifetime: ${formatTime(totalSeconds)}`}
          color="green"
        />

        <StatCard
          icon={Trophy}
          label="Total XP"
          value={`${xp} XP`}
          note="Earn XP as you progress"
          color="blue"
        />
      </div>

      {/* Tasks and progress */}

      <div className="grid gap-6 xl:grid-cols-3">
        <div
          id="daily-tasks"
          className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 xl:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Today's tasks
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Small steps, one at a time.
              </p>
            </div>

            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
              {completed}/{tasks.length} completed
            </span>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-5 space-y-3">
            {tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                  task.done
                    ? "border-emerald-100 bg-emerald-50/50"
                    : "border-slate-100 hover:border-violet-200 hover:bg-violet-50/30"
                }`}
              >
                {task.done ? (
                  <CheckCircle2
                    className="shrink-0 text-emerald-500"
                    size={22}
                  />
                ) : (
                  <Circle
                    className="shrink-0 text-slate-300"
                    size={22}
                  />
                )}

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold ${
                      task.done
                        ? "text-slate-400 line-through"
                        : "text-slate-800"
                    }`}
                  >
                    {task.title}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {task.category}
                  </p>
                </div>

                <span className="shrink-0 text-xs text-slate-400">
                  {task.time}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Progress card */}

        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-100 bg-white p-5">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-violet-500" />

              <h3 className="font-bold text-slate-900">
                Your daily progress
              </h3>
            </div>

            <div className="py-7 text-center">
              <div
                className="relative mx-auto flex h-32 w-32 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#8b5cf6 ${progress}%, #f1f0f5 ${progress}% 100%)`,
                }}
              >
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-2xl font-bold text-slate-900">
                    {progress}%
                  </span>

                  <span className="text-xs text-slate-400">
                    completed
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm font-semibold text-slate-700">
                {tasks.length === 0
                  ? "Ready when you are!"
                  : completed === tasks.length
                  ? "Amazing work!"
                  : "You've got this!"}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Every completed task counts.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5">
            <div className="flex items-center gap-2 text-orange-600">
              <Coffee size={19} />

              <h3 className="font-bold">Remember</h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-orange-900">
              Take breaks, drink water and be kind to yourself.
              Consistency is more important than perfection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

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
    streak,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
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
              toggleTask={toggleTask}
              totalSeconds={totalSeconds}
              todaySeconds={todaySeconds}
              wallet={wallet}
              xp={xp}
              streak={streak}
              onSessionComplete={completeFocusSession}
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
