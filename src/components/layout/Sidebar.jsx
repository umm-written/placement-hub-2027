
import navigation from "./navigation";

import {
  Settings,
  ChevronRight,
  Sparkles,
  X,
} from "lucide-react";

export default function Sidebar({
  active,
  setActive,
  open,
  setOpen,
}) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white p-5 transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Sparkles size={21} />
            </div>

            <div>
              <h1 className="font-bold text-slate-900">
                Placement Hub
              </h1>
              <p className="text-xs text-slate-400">
                Your journey, your pace.
              </p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="flex-1 space-y-1">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => {
                setActive(name);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                active === name
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon size={19} />
              {name}

              {active === name && (
                <ChevronRight
                  size={16}
                  className="ml-auto"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-4 text-white">
          <Sparkles size={20} className="mb-3" />

          <p className="font-semibold">
            Small steps count.
          </p>

          <p className="mt-1 text-xs leading-relaxed text-violet-100">
            You don't need to be perfect. Just keep showing up.
          </p>
        </div>

        <button className="mt-5 flex items-center gap-3 px-3 py-2 text-sm text-slate-500">
          <Settings size={18} />
          Settings
        </button>
      </aside>
    </>
  );
}
