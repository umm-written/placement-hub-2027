
import { ArrowLeft, ArrowRight, BookOpen, Target } from "lucide-react";

export default function AptitudeChapterList({
  chapters,
  completedByChapter,
  onBack,
  onSelectChapter,
}) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700"
      >
        <ArrowLeft size={16} />
        Back to dashboard
      </button>

      <div>
        <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">
          <Target size={17} />
          QUANTITATIVE APTITUDE
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Choose a chapter
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Select a topic to start learning, practise questions and take
          timed tests.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {chapters.map((chapter) => {
          const completed =
            completedByChapter[chapter.id]?.length || 0;

          return (
            <button
              key={chapter.id}
              onClick={() => onSelectChapter(chapter.id)}
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:border-violet-300 hover:bg-violet-50/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <BookOpen size={22} />
                </div>

                <ArrowRight
                  size={19}
                  className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-violet-600"
                />
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900">
                {chapter.title}
              </h2>

              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                {chapter.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-400">
                <span>{chapter.module.lessons.length} lessons</span>
                <span>·</span>
                <span>{chapter.module.questions.length} questions</span>
              </div>

              <div className="mt-4">
                <div className="mb-2 flex justify-between text-xs text-slate-400">
                  <span>Lesson progress</span>
                  <span>
                    {completed}/{chapter.module.lessons.length}
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-violet-600 transition-all"
                    style={{
                      width: `${
                        (completed / chapter.module.lessons.length) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
