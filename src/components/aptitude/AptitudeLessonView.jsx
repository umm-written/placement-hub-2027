
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Lightbulb,
} from "lucide-react";

export default function AptitudeLessonView({
  activeModule,
  lesson,
  lessonIndex,
  completedLessons,
  onSelectLesson,
  onPrevious,
  onNext,
  onMarkComplete,
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3">
        <p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          Lesson contents
        </p>

        <div className="space-y-1">
          {activeModule.lessons.map((item, index) => (
            <button
              key={item.id}
              onClick={() => onSelectLesson(index)}
              className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition ${
                lessonIndex === index
                  ? "bg-violet-50 text-violet-800"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {completedLessons.includes(item.id) ? (
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-emerald-500"
                />
              ) : (
                <Circle
                  size={17}
                  className="mt-0.5 shrink-0 text-slate-300"
                />
              )}

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs text-slate-400">
                  {item.duration}
                </span>
              </span>
            </button>
          ))}
        </div>
      </aside>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
            Lesson {lessonIndex + 1} of {activeModule.lessons.length}
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock3 size={13} />
            {lesson.duration}
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
          {lesson.title}
        </h2>

        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">
          {lesson.content}
        </p>

        <div className="mt-6 rounded-2xl border border-violet-100 bg-violet-50/70 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
            Key formula
          </p>
          <p className="mt-2 text-base font-semibold leading-7 text-violet-950">
            {lesson.formula}
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 text-slate-800">
            <BookOpen size={17} className="text-violet-600" />
            <h3 className="font-bold">Worked example</h3>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            {lesson.example}
          </p>
        </div>

        <div className="mt-5 flex gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <Lightbulb
            size={19}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div>
            <p className="text-sm font-bold text-amber-900">Quick tip</p>
            <p className="mt-1 text-sm leading-6 text-amber-900/80">
              {lesson.tip}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            onClick={onPrevious}
            disabled={lessonIndex === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={onMarkComplete}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <Check size={16} />
              {completedLessons.includes(lesson.id)
                ? "Completed"
                : "Mark complete"}
            </button>

            <button
              onClick={onNext}
              disabled={lessonIndex === activeModule.lessons.length - 1}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
