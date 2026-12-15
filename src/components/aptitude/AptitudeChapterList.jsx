import { ArrowLeft, ArrowRight, BookOpen, Target } from "lucide-react";

export default function AptitudeChapterList({ chapters, completedByChapter, onBack, onSelectChapter }) {
  return <div className="space-y-7">
    <button onClick={onBack} className="inline-flex min-h-9 items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"><ArrowLeft size={16}/>Back to dashboard</button>
    <section><p className="ph-eyebrow flex items-center gap-2"><Target size={14}/>Quantitative aptitude</p><h1 className="ph-editorial mt-2 text-4xl text-slate-900 sm:text-5xl">Choose your next <span className="italic text-[#55735e]">chapter.</span></h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">Build confidence topic by topic. Each chapter brings together lessons and practice questions.</p></section>
    <section className="overflow-hidden rounded-[18px] border border-slate-200 bg-[#fefdf9]">
      <div className="grid grid-cols-[minmax(0,1fr)_80px_80px] gap-3 border-b border-slate-200 px-4 py-3 text-[10px] font-bold uppercase tracking-[.13em] text-slate-400 sm:grid-cols-[minmax(0,1fr)_100px_100px_32px] sm:px-6"><span>Chapter</span><span className="text-right">Lessons</span><span className="text-right">Questions</span><span/></div>
      {chapters.map((chapter,index) => {
        const completed = completedByChapter[chapter.id]?.length || 0;
        const total = chapter.module.lessons.length;
        const percent = total ? Math.min(100,Math.round(completed/total*100)) : 0;
        return <button key={chapter.id} onClick={() => onSelectChapter(chapter.id)} className="group grid w-full grid-cols-[minmax(0,1fr)_80px_80px] items-center gap-3 border-b border-slate-100 px-4 py-4 text-left transition last:border-b-0 hover:bg-[#f7f6f0] sm:grid-cols-[minmax(0,1fr)_100px_100px_32px] sm:px-6 sm:py-5">
          <span className="flex min-w-0 items-center gap-3"><span className="hidden w-5 shrink-0 text-xs tabular-nums text-slate-400 sm:inline">{String(index+1).padStart(2,"0")}</span><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf2e9] text-[#285640]"><BookOpen size={17}/></span><span className="min-w-0"><span className="block truncate text-sm font-semibold text-slate-800">{chapter.title}</span><span className="mt-1 block text-xs text-slate-500">{completed}/{total} lessons completed</span><span className="mt-2 block h-1 w-full max-w-[180px] overflow-hidden rounded-full bg-slate-100"><span className="block h-full rounded-full bg-[#6f987b]" style={{width:`${percent}%`}}/></span></span></span>
          <span className="text-right text-sm tabular-nums text-slate-600">{total}</span><span className="text-right text-sm tabular-nums text-slate-600">{chapter.module.questions.length}</span><ArrowRight size={17} className="hidden text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#285640] sm:block"/>
        </button>;
      })}
    </section>
  </div>;
}
