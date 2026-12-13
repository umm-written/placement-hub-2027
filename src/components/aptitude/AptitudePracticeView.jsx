
import { RotateCcw } from "lucide-react";
import AptitudeQuestion from "./AptitudeQuestion";

export default function AptitudePracticeView({
  activeModule,
  correctCount,
  answeredCount,
  onReset,
  levels,
  level,
  onSelectLevel,
  visibleQuestions,
  answers,
  checked,
  onSelectAnswer,
  onCheckAnswer,
}) {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {activeModule.title} practice
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Work through each level and check your reasoning.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xl font-bold text-slate-900">
              {correctCount}/{answeredCount}
            </p>
            <p className="text-xs text-slate-400">Correct / checked</p>
          </div>

          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {levels.map((item) => (
          <button
            key={item}
            onClick={() => onSelectLevel(item)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              level === item
                ? "bg-violet-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-400">
        Showing {visibleQuestions.length} questions. The Advanced set
        combines multiple concepts and requires more steps.
      </p>

      <div className="grid gap-4">
        {visibleQuestions.map((question, index) => (
          <AptitudeQuestion
            key={question.id}
            question={question}
            index={index}
            selectedAnswer={answers[question.id]}
            hasChecked={Boolean(checked[question.id])}
            isCorrect={answers[question.id] === question.answer}
            testStarted={false}
            testFinished={false}
            onSelectAnswer={(optionIndex) =>
              onSelectAnswer(question.id, optionIndex)
            }
            onCheckAnswer={() => onCheckAnswer(question.id)}
          />
        ))}
      </div>
    </section>
  );
}
