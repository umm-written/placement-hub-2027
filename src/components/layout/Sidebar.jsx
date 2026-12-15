import navigation from "./navigation";
import { X, Leaf } from "lucide-react";

export default function Sidebar({ active, setActive, open, setOpen }) {
  return (
    <>
      {open && <button type="button" className="fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-[2px] lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation overlay" />}
      <aside className={`ph-mobile-nav fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r border-slate-200 bg-[#fefdf9] px-5 py-6 transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`} aria-label="Workspace sidebar">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#285640] text-[#d7ea72]"><Leaf size={21} strokeWidth={1.8} /></div>
            <div><h1 className="text-[15px] font-bold tracking-tight text-slate-900">Placement Hub</h1><p className="mt-0.5 text-[11px] tracking-wide text-slate-500">THE STUDY JOURNAL</p></div>
          </div>
          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation menu"><X size={19} /></button>
        </div>
        <p className="ph-eyebrow mb-3 px-3">Your workspace</p>
        <nav className="flex-1 space-y-1" aria-label="Main navigation">
          {navigation.map(({ name, icon: Icon }) => {
            const selected = active === name;
            return <button key={name} type="button" onClick={() => { setActive(name); setOpen(false); }} aria-current={selected ? "page" : undefined} className={`group flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[13px] font-medium transition-colors ${selected ? "bg-[#eaf0e8] text-[#285640]" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}>
              <Icon size={18} strokeWidth={selected ? 2.2 : 1.8} /><span>{name}</span>{selected && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#285640]" />}
            </button>;
          })}
        </nav>
        <div className="border-t border-slate-200 pt-5">
          <div className="rounded-xl bg-[#f3f1e9] p-4"><p className="text-xs font-semibold text-slate-800">A note to keep</p><p className="mt-2 text-xs leading-5 text-slate-500">Progress is built in ordinary moments. Show up for the next one.</p></div>
          <p className="mt-4 px-1 text-[10px] tracking-wide text-slate-400">MADE FOR STEADY PROGRESS</p>
        </div>
      </aside>
    </>
  );
}
