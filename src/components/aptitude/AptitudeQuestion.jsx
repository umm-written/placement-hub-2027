
export default function AptitudeQuestion({
  question,
  index,
  showLevel = true,
  selectedAnswer,
  hasChecked,
  isCorrect,
  testStarted,
  testFinished,
  onSelectAnswer,
  onCheckAnswer,
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Question {index + 1}
        </span>

        <div className="flex items-center gap-2">
          {showLevel && (
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
              {question.level}
            </span>
          )}

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
            {question.topic}
          </span>
        </div>
      </div>

      <h3 className="mt-3 text-base font-semibold leading-7 text-slate-900">
        {question.question}
      </h3>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {question.options.map((option, optionIndex) => {
          const selected = selectedAnswer === optionIndex;
          const correctOption =
            hasChecked && optionIndex === question.answer;
          const wrongSelected =
            hasChecked && selected && !isCorrect;

          return (
            <button
              key={`${question.id}-${optionIndex}`}
              disabled={hasChecked || (testStarted && testFinished)}
              onClick={() => onSelectAnswer(optionIndex)}
              className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                correctOption
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : wrongSelected
                    ? "border-rose-300 bg-rose-50 text-rose-800"
                    : selected
                      ? "border-violet-300 bg-violet-50 text-violet-800"
                      : "border-slate-200 text-slate-600 hover:border-violet-200 hover:bg-violet-50/40"
              } disabled:cursor-default`}
            >
              <span className="mr-2 text-xs text-slate-400">
                {String.fromCharCode(65 + optionIndex)}.
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {hasChecked ? (
        <div
          className={`mt-4 rounded-xl p-4 ${
            isCorrect ? "bg-emerald-50" : "bg-rose-50"
          }`}
        >
          <p
            className={`text-sm font-bold ${
              isCorrect ? "text-emerald-800" : "text-rose-800"
            }`}
          >
            {isCorrect
              ? "Correct answer!"
              : `Correct answer: ${question.options[question.answer]}`}
          </p>

          <p className="mt-1 text-sm leading-6 text-slate-600">
            {question.explanation}
          </p>
        </div>
      ) : (
        <div className="mt-4">
          {!testStarted && (
            <button
              disabled={selectedAnswer === undefined}
              onClick={onCheckAnswer}
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-35"
            >
              Check answer
            </button>
          )}
        </div>
      )}
    </article>
  );
}
