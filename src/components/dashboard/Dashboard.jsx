
import { useState } from "react";

import {
  Clock3,
  Flame,
  Wallet,
  Play,
  CheckCircle2,
  Circle,
  Sparkles,
  Target,
  Zap,
  Coffee,
  Trophy,
} from "lucide-react";

import StudyTimer from "../shared/StudyTimer";
import StatCard from "./StatCard";

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return `${hours}h ${minutes}m`;
}

export default function Dashboard({
  tasks,
  allTasks,
  toggleTask,
  totalSeconds,
  todaySeconds,
  wallet,
  xp,
  streak,
  onSessionComplete,
  onSessionPartial,
}) {
  const [selectedTaskId, setSelectedTaskId] = useState("");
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

      <StudyTimer
        tasks={allTasks.filter(task => !task.done)}
        selectedTaskId={selectedTaskId}
        onTaskChange={setSelectedTaskId}
        onSessionComplete={onSessionComplete}
        onSessionPartial={onSessionPartial}
        />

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
