import { useState } from "react";
import { Clock3, Flame, Wallet, Play, Check, Circle, ArrowUpRight, Target, Trophy, CalendarDays, BookOpen } from "lucide-react";
import StudyTimer from "../shared/StudyTimer";

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

export default function Dashboard({ tasks, allTasks, toggleTask, totalSeconds, todaySeconds, wallet, xp, streak, onSessionComplete, onSessionPartial }) {
  const [selectedTaskId, setSelectedTaskId] = useState("");
  const completed = tasks.filter((task) => task.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  const nextTask = tasks.find((task) => !task.done);
  const remainingTasks = tasks.length - completed;

  return <div className="space-y-8">
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="ph-eyebrow">{today}</p><h2 className="ph-editorial mt-2 text-[2.45rem] leading-[1.05] text-slate-900 sm:text-5xl">Make today <span className="italic text-[#55735e]">count.</span></h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">A little focused effort, repeated often, becomes something remarkable.</p></div>
      <div className="flex items-center gap-2 self-start rounded-full border border-slate-200 bg-[#fefdf9] px-3.5 py-2 text-xs text-slate-600 sm:self-auto"><span className="h-2 w-2 rounded-full bg-[#b3c86a]" />Preparing for <strong className="font-semibold text-slate-800">TCS NQT</strong></div>
    </section>

    <section className="relative overflow-hidden rounded-[22px] bg-[#285640] p-6 text-[#fefdf9] sm:p-8 lg:p-9">
      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.19em] text-[#d7ea72]"><Target size={14} />Today's intention</p>
          <h3 className="ph-editorial mt-4 max-w-xl text-3xl leading-tight sm:text-[2.7rem]">{nextTask ? "Start with the next small win." : tasks.length ? "You made room for progress today." : "Begin with one meaningful task."}</h3>
          <p className="mt-3 max-w-lg text-sm leading-6 text-white/70">{nextTask ? `Your next planned step is ${nextTask.title}. Give it your attention, one session at a time.` : tasks.length ? "Your planned tasks are complete. Take a moment to appreciate the work you put in." : "Add a task to your daily plan, then settle into a focused session."}</p>
          <button type="button" onClick={() => document.getElementById("focus-timer")?.scrollIntoView({ behavior: "smooth", block: "center" })} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#d7ea72] px-5 text-sm font-semibold text-[#202923] transition hover:bg-[#e2f28d]"><Play size={15} fill="currentColor" />Start a focus session</button>
        </div>
        <div className="border-t border-white/15 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex items-end justify-between gap-4"><div><p className="text-xs text-white/60">Today's plan</p><p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">{progress}<span className="text-xl text-white/55">%</span></p></div><p className="pb-1 text-xs text-white/65">{completed} of {tasks.length} complete</p></div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-[#d7ea72] transition-all duration-500" style={{ width: `${progress}%` }} /></div>
          <div className="mt-5 flex items-center justify-between text-xs text-white/65"><span>{remainingTasks} {remainingTasks === 1 ? "task" : "tasks"} to go</span><span>{formatTime(todaySeconds)} studied today</span></div>
        </div>
      </div>
      <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" /><div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border border-white/10" />
    </section>

    <section className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.8fr)]">
      <div id="focus-timer" className="scroll-mt-24"><StudyTimer tasks={allTasks.filter((task) => !task.done)} selectedTaskId={selectedTaskId} onTaskChange={setSelectedTaskId} onSessionComplete={onSessionComplete} onSessionPartial={onSessionPartial} /></div>
      <aside className="ph-panel flex flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between"><div><p className="ph-eyebrow">Your rhythm</p><h3 className="mt-1 text-lg font-semibold text-slate-900">A few good numbers</h3></div><ArrowUpRight size={18} className="text-slate-400" /></div>
        <div className="mt-5 divide-y divide-slate-200">
          <div className="flex items-center gap-3 py-4 first:pt-0"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf2e9] text-[#285640]"><Clock3 size={17} /></span><div className="min-w-0 flex-1"><p className="text-xs text-slate-500">Study time today</p><p className="mt-0.5 text-xl font-semibold tabular-nums text-slate-900">{formatTime(todaySeconds)}</p></div></div>
          <div className="flex items-center gap-3 py-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f5eee7] text-[#9f6045]"><Flame size={17} /></span><div className="min-w-0 flex-1"><p className="text-xs text-slate-500">Current streak</p><p className="mt-0.5 text-xl font-semibold tabular-nums text-slate-900">{streak} <span className="text-sm font-normal text-slate-500">days</span></p></div></div>
          <div className="flex items-center gap-3 py-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2f4df] text-[#6e8d34]"><Wallet size={17} /></span><div className="min-w-0 flex-1"><p className="text-xs text-slate-500">Study wallet</p><p className="mt-0.5 text-xl font-semibold tabular-nums text-slate-900">₹{wallet}</p></div></div>
          <div className="flex items-center gap-3 py-4 last:pb-0"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf2e9] text-[#285640]"><Trophy size={17} /></span><div className="min-w-0 flex-1"><p className="text-xs text-slate-500">Experience points</p><p className="mt-0.5 text-xl font-semibold tabular-nums text-slate-900">{xp} <span className="text-sm font-normal text-slate-500">XP</span></p></div></div>
        </div>
        <p className="mt-auto border-t border-slate-200 pt-4 text-xs leading-5 text-slate-500">{formatTime(totalSeconds)} of focused time recorded in total. Keep building on it.</p>
      </aside>
    </section>

    <section className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,.65fr)]">
      <div id="daily-tasks" className="ph-panel p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="ph-eyebrow">The plan</p><h3 className="mt-1 text-xl font-semibold text-slate-900">Today's tasks</h3><p className="mt-1 text-xs text-slate-500">Check off each step as you go.</p></div><span className="text-xs font-medium tabular-nums text-slate-500">{completed}/{tasks.length} done</span></div>
        <div className="mt-5 divide-y divide-slate-200">
          {tasks.length ? tasks.map((task) => <button key={task.id} type="button" onClick={() => toggleTask(task.id)} aria-pressed={task.done} className="flex min-h-[68px] w-full items-center gap-3 py-3 text-left transition hover:bg-[#f8f7f1] focus-visible:relative focus-visible:rounded-lg">
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${task.done ? "border-[#285640] bg-[#285640] text-white" : "border-slate-300 text-transparent"}`}>{task.done ? <Check size={14} /> : <Circle size={13} />}</span>
            <span className="min-w-0 flex-1"><span className={`block truncate text-sm font-medium ${task.done ? "text-slate-400 line-through" : "text-slate-800"}`}>{task.title}</span><span className="mt-1 block text-xs text-slate-500">{task.category}</span></span>
            <span className="shrink-0 text-xs tabular-nums text-slate-400">{task.time}</span>
          </button>) : <div className="py-9 text-center"><CalendarDays size={23} className="mx-auto text-slate-300" /><p className="mt-3 text-sm font-medium text-slate-700">Nothing planned for today.</p><p className="mt-1 text-xs text-slate-500">Add a task in Daily Plan when you're ready.</p></div>}
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-[18px] border border-[#e5e1d7] bg-[#f0eee5] p-5 sm:p-6">
        <div><p className="ph-eyebrow">A gentle reminder</p><h3 className="ph-editorial mt-3 text-2xl leading-tight text-slate-900">Consistency over intensity.</h3><p className="mt-3 text-sm leading-6 text-slate-600">You don't need a perfect day. Give the next task an honest attempt, take a proper break, and return when you're ready.</p></div>
        <div className="mt-8 flex items-center gap-3 border-t border-slate-300/70 pt-4 text-xs text-slate-500"><BookOpen size={16} />One page, one problem, one session at a time.</div>
      </div>
    </section>
  </div>;
}
