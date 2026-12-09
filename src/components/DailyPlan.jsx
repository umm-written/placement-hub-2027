
import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock3,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  X,
  ClipboardList,
  Sparkles,
} from "lucide-react";

const CATEGORIES = [
  "Aptitude",
  "Python & Coding",
  "Technical",
  "Semester",
  "Projects",
  "Revision",
];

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

function TaskForm({ initialTask, onSave, onCancel }) {
  const [title, setTitle] = useState(initialTask?.title || "");
  const [category, setCategory] = useState(
    initialTask?.category || "Aptitude"
  );
  const [description, setDescription] = useState(
    initialTask?.description || ""
  );
  const [duration, setDuration] = useState(
    initialTask?.estimatedMinutes || 30
  );
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    const minutes = Number(duration);

    if (!Number.isFinite(minutes) || minutes <= 0) {
      setError("Please enter a valid duration.");
      return;
    }

    onSave({
      title,
      category,
      description,
      estimatedMinutes: minutes,
    });
  }

  return (
    <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {initialTask ? "Edit task" : "Create a task"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Break your goals into manageable steps.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close form"
        >
          <X size={19} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Task title *
          </label>
          <input
            value={title}
            onChange={event => setTitle(event.target.value)}
            placeholder="e.g. Practice percentages"
            maxLength={100}
            autoFocus
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Category *
          </label>
          <select
            value={category}
            onChange={event => setCategory(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          >
            {CATEGORIES.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Description
            <span className="ml-1 font-normal text-slate-400">
              (optional)
            </span>
          </label>
          <textarea
            value={description}
            onChange={event => setDescription(event.target.value)}
            placeholder="What do you want to accomplish?"
            rows={3}
            maxLength={300}
            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Estimated duration (minutes) *
          </label>
          <input
            type="number"
            min="1"
            max="1440"
            step="1"
            value={duration}
            onChange={event => setDuration(event.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />
        </div>

        {error && (
          <p className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            {initialTask ? "Save changes" : "Add task"}
          </button>
        </div>
      </form>
    </div>
  );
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

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <SummaryCard
          label="Total tasks"
          value={dailyTasks.length}
          icon={ClipboardList}
          color="violet"
        />

        <SummaryCard
          label="Completed"
          value={`${completedCount}/${dailyTasks.length}`}
          icon={CheckCircle2}
          color="green"
        />

        <SummaryCard
          label="Planned time"
          value={formatDuration(plannedMinutes)}
          icon={Clock3}
          color="blue"
        />

        <SummaryCard
          label="Completed time"
          value={formatDuration(completedMinutes)}
          icon={Sparkles}
          color="orange"
        />
      </div>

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

      <section className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {selectedDate === today ? "Today's tasks" : "Tasks"}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Check off each task as you complete it.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            {completedCount}/{dailyTasks.length} completed
          </span>
        </div>

        {dailyTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
              <CalendarDays size={28} />
            </div>

            <h4 className="mt-4 font-semibold text-slate-800">
              Nothing planned yet.
            </h4>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              Start with one small task. You can add, edit and
              organise your learning activities here.
            </p>

            <button
              onClick={openAddForm}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <Plus size={17} />
              Create your first task
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {dailyTasks.map(task => (
              <div
                key={task.id}
                className={`group flex flex-wrap items-center gap-3 rounded-xl border p-4 transition ${
                  task.done
                    ? "border-emerald-100 bg-emerald-50/40"
                    : "border-slate-100 hover:border-violet-200"
                }`}
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="shrink-0"
                  aria-label={
                    task.done
                      ? "Mark task incomplete"
                      : "Mark task complete"
                  }
                >
                  {task.done ? (
                    <CheckCircle2
                      size={23}
                      className="text-emerald-500"
                    />
                  ) : (
                    <Circle
                      size={23}
                      className="text-slate-300 transition group-hover:text-violet-500"
                    />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <p
                    className={`break-words text-sm font-semibold ${
                      task.done
                        ? "text-slate-400 line-through"
                        : "text-slate-800"
                    }`}
                  >
                    {task.title}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span>{task.category}</span>

                    {task.description && (
                      <>
                        <span>·</span>
                        <span>{task.description}</span>
                      </>
                    )}
                  </div>

                  {Number(task.actualMinutes) > 0 && (
                    <p className="mt-1 text-xs text-emerald-600">
                      {formatDuration(task.actualMinutes)} studied
                    </p>
                  )}
                </div>

                <span className="shrink-0 text-xs font-medium text-slate-400">
                  {formatDuration(
                    Number(task.estimatedMinutes) || 0
                  )}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditForm(task)}
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-violet-50 hover:text-violet-600"
                    aria-label={`Edit ${task.title}`}
                    title="Edit task"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(task)}
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                    aria-label={`Delete ${task.title}`}
                    title="Delete task"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function SummaryCard({ label, value, icon: Icon, color }) {
  const styles = {
    violet: "bg-violet-50 text-violet-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
      <div
        className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${styles[color]}`}
      >
        <Icon size={20} />
      </div>

      <p className="text-xs text-slate-500">{label}</p>

      <p className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
        {value}
      </p>
    </div>
  );
}
