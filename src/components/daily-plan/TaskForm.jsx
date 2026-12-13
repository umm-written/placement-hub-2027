
import { useState } from "react";
import { X } from "lucide-react";

const CATEGORIES = [
  "Aptitude",
  "Python & Coding",
  "Technical",
  "Semester",
  "Projects",
  "Revision",
];

export default function TaskForm({
  initialTask,
  onSave,
  onCancel,
}) {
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
