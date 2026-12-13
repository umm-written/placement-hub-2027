
import { RotateCcw, Trophy } from "lucide-react";
import AptitudeQuestion from "./AptitudeQuestion";

export default function AptitudeTimedTest({
  testQuestions,
  timeRemaining,
  testAnswered,
  testCorrect,
  testFinished,
  answers,
  checked,
  onSelectAnswer,
  onCheckAnswer,
  onSubmit,
  onRestart,
}) {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Timed mixed test
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Mixed TCS NQT-style questions. Choose your answers, then
            submit to review.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xl font-bold tabular-nums text-slate-900">
              {timeRemaining}
            </p>
            <p className="text-xs text-slate-400">Time remaining</p>
          </div>

          <div className="text-right">
            <p className="text-xl font-bold text-slate-900">
              {testAnswered}/{testQuestions.length}
            </p>
            <p className="text-xs text-slate-400">Attempted</p>
          </div>
        </div>
      </div>

      {testFinished && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="flex items-center gap-2 font-bold text-emerald-900">
            <Trophy size={18} />
            Test submitted
          </div>

          <p className="mt-1 text-sm text-emerald-800">
            Score: {testCorrect}/{testQuestions.length}. Review each
            explanation below.
          </p>
        </div>
      )}

      {!testFinished && (
        <button
          onClick={onSubmit}
          className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Submit test
        </button>
      )}

      <div className="grid gap-4">
        {testQuestions.map((question, index) => (
          <AptitudeQuestion
            key={question.id}
            question={question}
            index={index}
            showLevel={true}
            selectedAnswer={answers[question.id]}
            hasChecked={Boolean(checked[question.id])}
            isCorrect={answers[question.id] === question.answer}
            testStarted={true}
            testFinished={testFinished}
            onSelectAnswer={(optionIndex) =>
              onSelectAnswer(question.id, optionIndex)
            }
            onCheckAnswer={() => onCheckAnswer(question.id)}
          />
        ))}
      </div>

      {testFinished && (
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Start another test
        </button>
      )}
    </section>
  );
}
