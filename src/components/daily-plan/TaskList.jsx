
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
} from "lucide-react";

export default function TaskList({
  dailyTasks,
  selectedDate,
  today,
  completedCount,
  openAddForm,
  toggleTask,
  formatDuration,
  openEditForm,
  handleDelete,
}) {
  return (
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
  );
}
