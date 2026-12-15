import { ArrowLeft, ArrowRight, BookOpen, Brain, CheckCircle2, Code2, Circle, Target } from "lucide-react";

export default function PythonHome({ onBack, onOpenPythonLearning, onOpenDsaPractice, completedCount, pythonLessons, totalDsaProblems }) {
  const lessonPercent = pythonLessons.length ? Math.round(completedCount/pythonLessons.length*100) : 0;
  return <div className="space-y-7">
    <button onClick={onBack} className="inline-flex min-h-9 items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"><ArrowLeft size={16}/>Back to dashboard</button>
    <section><p className="ph-eyebrow flex items-center gap-2"><Code2 size={14}/>Python & coding</p><h1 className="ph-editorial mt-2 text-4xl text-slate-900 sm:text-5xl">Learn to think <span className="italic text-[#55735e]">in code.</span></h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">Start with Python fundamentals, then turn those ideas into problem-solving practice.</p></section>
    <section className="grid gap-4 lg:grid-cols-2">
      <button onClick={onOpenPythonLearning} className="group flex min-h-[230px] flex-col rounded-[18px] bg-[#285640] p-6 text-left text-[#fefdf9] transition hover:bg-[#214735] sm:p-7">
        <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#d7ea72]"><BookOpen size={21}/></span><ArrowRight size={19} className="text-white/60 transition group-hover:translate-x-1"/></div>
        <span className="mt-6 text-[10px] font-bold uppercase tracking-[.17em] text-[#d7ea72]">Learning path 01</span><span className="mt-2 text-xl font-semibold">Python Learning</span><span className="mt-2 max-w-sm text-sm leading-6 text-white/70">Syntax, data types, conditions, loops, functions and the foundations you need to write confidently.</span>
        <span className="mt-auto flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/70"><span>{completedCount} of {pythonLessons.length} lessons complete</span><span>{lessonPercent}%</span></span>
      </button>
      <button onClick={onOpenDsaPractice} className="group flex min-h-[230px] flex-col rounded-[18px] border border-slate-200 bg-[#fefdf9] p-6 text-left transition hover:border-[#9fbea6] hover:bg-[#f8f8f2] sm:p-7">
        <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf2e9] text-[#285640]"><Brain size={21}/></span><ArrowRight size={19} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#285640]"/></div>
        <span className="mt-6 text-[10px] font-bold uppercase tracking-[.17em] text-[#55735e]">Practice path 02</span><span className="mt-2 text-xl font-semibold text-slate-900">DSA Practice</span><span className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Apply what you know through structured coding problems, topic by topic and difficulty by difficulty.</span>
        <span className="mt-auto flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500"><span>{totalDsaProblems} problems in the library</span><span className="font-semibold text-[#285640]">Explore problems</span></span>
      </button>
    </section>
    <section className="rounded-[18px] border border-slate-200 bg-[#fefdf9] p-5 sm:p-6">
      <div className="flex items-center gap-3"><Target size={19} className="text-[#55735e]"/><div><p className="ph-eyebrow">The sequence</p><h2 className="mt-1 text-lg font-semibold text-slate-900">A practical learning path</h2></div></div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="flex items-start gap-3"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#477557]"/><div><p className="text-sm font-semibold text-slate-800">Python fundamentals</p><p className="mt-1 text-xs leading-5 text-slate-500">Build a foundation in the language. {completedCount} lessons completed so far.</p></div></div>
        <div className="flex items-start gap-3"><Circle size={19} className="mt-0.5 shrink-0 text-slate-300"/><div><p className="text-sm font-semibold text-slate-800">DSA and problem solving</p><p className="mt-1 text-xs leading-5 text-slate-500">Use Python to work through the {totalDsaProblems} available coding challenges.</p></div></div>
      </div>
    </section>
  </div>;
}
