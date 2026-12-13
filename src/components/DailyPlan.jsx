
import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";

import TaskForm from "./daily-plan/TaskForm";
import TaskList from "./daily-plan/TaskList";
import SummaryCards from "./daily-plan/SummaryCards";

function getLocalDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function changeDate(dateString, amount) {
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + amount);
  return getLocalDate(date);
}

function formatDate(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
}

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;

  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;

  return remaining
    ? `${hours}h ${remaining}m`
    : `${hours}h`;
}

export default function DailyPlan({
  tasks,
  addTask,
  updateTask,
  deleteTask,
  toggleTask,
}) {
  const today = getLocalDate();

  const [selectedDate, setSelectedDate] = useState(today);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const dailyTasks = useMemo(
    () =>
      tasks
        .filter(task => task.date === selectedDate)
        .sort((a, b) => {
          if (a.done !== b.done) {
            return Number(a.done) - Number(b.done);
          }

          return new Date(a.createdAt) - new Date(b.createdAt);
        }),
    [tasks, selectedDate]
  );

  const completedCount = dailyTasks.filter(
    task => task.done
  ).length;

  const plannedMinutes = dailyTasks.reduce(
    (total, task) => total + (Number(task.estimatedMinutes) || 0),
    0
  );

  const completedMinutes = dailyTasks
    .filter(task => task.done)
    .reduce(
      (total, task) =>
        total + (Number(task.estimatedMinutes) || 0),
      0
    );

  const progress = dailyTasks.length
    ? Math.round((completedCount / dailyTasks.length) * 100)
    : 0;

  function openAddForm() {
    setEditingTask(null);
    setShowForm(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingTask(null);
  }

  function handleSave(formData) {
    if (editingTask) {
      updateTask(editingTask.id, formData);
    } else {
      addTask({
        ...formData,
        date: selectedDate,
      });
    }

    closeForm();
  }

  function handleDelete(task) {
    const confirmed = window.confirm(
      `Delete "${task.title}"? This action cannot be undone.`
    );

    if (confirmed) {
      deleteTask(task.id);
    }
  }

  return (
    <div className="space-y-7">
      {/* Page heading */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">
            YOUR DAILY WORKSPACE
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Plan your day.
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            A flexible plan, one small step at a time.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
        >
          <Plus size={18} />
          Add task
        </button>
      </div>

      {/* Date selector */}

      <section className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <CalendarDays size={22} />
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Selected date
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {formatDate(selectedDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setSelectedDate(date => changeDate(date, -1))
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50"
              aria-label="Previous day"
            >
              <ChevronLeft size={19} />
            </button>

            <input
              type="date"
              value={selectedDate}
              onChange={event =>
                event.target.value &&
                setSelectedDate(event.target.value)
              }
              className="min-w-0 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-400"
              aria-label="Choose date"
            />

            <button
              onClick={() =>
                setSelectedDate(date => changeDate(date, 1))
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50"
              aria-label="Next day"
            >
              <ChevronRight size={19} />
            </button>

            {selectedDate !== today && (
              <button
                onClick={() => setSelectedDate(today)}
                className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
              >
                Today
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Summary cards */}
      <SummaryCards
        totalTasks={dailyTasks.length}
        completedCount={completedCount}
        plannedMinutes={plannedMinutes}
        completedMinutes={completedMinutes}
        formatDuration={formatDuration}
      />

      {/* Progress */}

      <section className="rounded-2xl border border-slate-100 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900">
              Daily progress
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Based on completed tasks.
            </p>
          </div>

          <span className="text-lg font-bold text-violet-700">
            {progress}%
          </span>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-violet-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Task form */}

      {showForm && (
        <TaskForm
          initialTask={editingTask}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}

      {/* Task list */}
      <TaskList
        dailyTasks={dailyTasks}
        selectedDate={selectedDate}
        today={today}
        completedCount={completedCount}
        openAddForm={openAddForm}
        toggleTask={toggleTask}
        formatDuration={formatDuration}
        openEditForm={openEditForm}
        handleDelete={handleDelete}
      />
    </div>
  );
}
