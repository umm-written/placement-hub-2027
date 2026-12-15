import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Clock3, CheckCircle2, ListTodo } from "lucide-react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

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
  return new Date(`${dateString}T12:00:00`).toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}
function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return remaining ? `${hours}h ${remaining}m` : `${hours}h`;
}

export default function DailyPlan({ tasks, addTask, updateTask, deleteTask, toggleTask }) {
  const today = getLocalDate();
  const [selectedDate, setSelectedDate] = useState(today);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const dailyTasks = useMemo(() => tasks.filter(task => task.date === selectedDate).sort((a,b) => {
    if (a.done !== b.done) return Number(a.done) - Number(b.done);
    return new Date(a.createdAt) - new Date(b.createdAt);
  }), [tasks, selectedDate]);
  const completedCount = dailyTasks.filter(task => task.done).length;
  const plannedMinutes = dailyTasks.reduce((total, task) => total + (Number(task.estimatedMinutes) || 0), 0);
  const completedMinutes = dailyTasks.filter(task => task.done).reduce((total, task) => total + (Number(task.actualMinutes) || 0), 0);
  const progress = dailyTasks.length ? Math.round((completedCount / dailyTasks.length) * 100) : 0;

  function openAddForm() { setEditingTask(null); setShowForm(true); }
  function openEditForm(task) { setEditingTask(task); setShowForm(true); }
  function closeForm() { setShowForm(false); setEditingTask(null); }
  function handleSave(formData) {
    if (editingTask) updateTask(editingTask.id, formData);
    else addTask({ ...formData, date: selectedDate });
    closeForm();
  }
  function handleDelete(task) {
    if (window.confirm(`Delete "${task.title}"? This action cannot be undone.`)) deleteTask(task.id);
  }

  return <div className="space-y-7">
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="ph-eyebrow">Make a little room for progress</p><h1 className="ph-editorial mt-2 text-4xl leading-tight text-slate-900 sm:text-5xl">Plan with <span className="italic text-[#55735e]">intention.</span></h1><p className="mt-3 text-sm text-slate-500">A flexible plan, shaped around the day you actually have.</p></div>
      <button onClick={openAddForm} className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-[#285640] px-5 text-sm font-semibold text-white transition hover:bg-[#214735]"><Plus size={17}/>Add a task</button>
    </section>

    <section className="flex flex-col gap-4 rounded-[18px] border border-slate-200 bg-[#fefdf9] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf2e9] text-[#285640]"><CalendarDays size={19}/></span><div><p className="ph-eyebrow">Selected day</p><p className="mt-1 text-sm font-semibold text-slate-800">{formatDate(selectedDate)}</p></div></div>
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setSelectedDate(date => changeDate(date,-1))} className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100" aria-label="Previous day"><ChevronLeft size={18}/></button>
        <input type="date" value={selectedDate} onChange={event => event.target.value && setSelectedDate(event.target.value)} className="h-10 min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#285640]" aria-label="Choose date"/>
        <button onClick={() => setSelectedDate(date => changeDate(date,1))} className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100" aria-label="Next day"><ChevronRight size={18}/></button>
        {selectedDate !== today && <button onClick={() => setSelectedDate(today)} className="h-10 rounded-lg bg-[#edf2e9] px-3 text-xs font-semibold text-[#285640] hover:bg-[#dce9de]">Today</button>}
      </div>
    </section>

    <section className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(270px,.7fr)]">
      <div className="min-w-0">
        {showForm && <div className="mb-5"><TaskForm initialTask={editingTask} onSave={handleSave} onCancel={closeForm}/></div>}
        <TaskList dailyTasks={dailyTasks} selectedDate={selectedDate} today={today} completedCount={completedCount} openAddForm={openAddForm} toggleTask={toggleTask} formatDuration={formatDuration} openEditForm={openEditForm} handleDelete={handleDelete}/>
      </div>
      <aside className="ph-panel h-fit p-5 sm:p-6">
        <p className="ph-eyebrow">At a glance</p><h2 className="mt-1 text-lg font-semibold text-slate-900">Your day, in focus</h2>
        <div className="mt-5 flex items-end gap-2"><span className="ph-editorial text-5xl text-slate-900">{progress}</span><span className="pb-1 text-sm text-slate-500">percent complete</span></div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#285640] transition-all duration-500" style={{width:`${progress}%`}}/></div>
        <div className="mt-5 divide-y divide-slate-200">
          <div className="flex items-center gap-3 py-4"><ListTodo size={17} className="text-slate-500"/><span className="flex-1 text-xs text-slate-500">Tasks completed</span><strong className="text-sm tabular-nums text-slate-800">{completedCount}/{dailyTasks.length}</strong></div>
          <div className="flex items-center gap-3 py-4"><Clock3 size={17} className="text-slate-500"/><span className="flex-1 text-xs text-slate-500">Time planned</span><strong className="text-sm tabular-nums text-slate-800">{formatDuration(plannedMinutes)}</strong></div>
          <div className="flex items-center gap-3 py-4"><CheckCircle2 size={17} className="text-[#477557]"/><span className="flex-1 text-xs text-slate-500">Time studied</span><strong className="text-sm tabular-nums text-slate-800">{formatDuration(completedMinutes)}</strong></div>
        </div>
        <p className="border-t border-slate-200 pt-4 text-xs leading-5 text-slate-500">Keep the plan realistic. You can always adjust it as the day unfolds.</p>
      </aside>
    </section>
  </div>;
}
