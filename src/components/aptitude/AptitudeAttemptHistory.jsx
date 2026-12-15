
export default function AptitudeAttemptHistory({ attempts, chapterId }) {
  const chapterAttempts = attempts
    .filter((attempt) => attempt.chapterId === chapterId)
    .slice(0, 5);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-900">
          Recent test attempts
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Your latest timed test results for this chapter.
        </p>
      </div>

      {chapterAttempts.length === 0 ? (
        <p className="text-sm text-slate-500">
          No timed tests attempted yet. Complete a timed test to see your
          history here.
        </p>
      ) : (
        <div className="space-y-3">
          {chapterAttempts.map((attempt) => (
            <div
              key={attempt.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
            >
              <div>
                <p className="font-semibold text-slate-800">
                  {new Date(attempt.attemptedAt).toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {attempt.attemptedQuestions}/{attempt.totalQuestions} questions
                  attempted
                </p>
              </div>

              <div className="text-right">
                <p className="font-bold text-slate-900">
                  {attempt.score}/{attempt.totalQuestions}
                </p>
                <p className="text-sm font-semibold text-violet-600">
                  {attempt.accuracy}% accuracy
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
