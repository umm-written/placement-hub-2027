
import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Timer,
  CheckCircle2,
} from "lucide-react";

const DURATION = 25 * 60;

export default function StudyTimer({ onSessionComplete }) {
  const [remaining, setRemaining] = useState(DURATION);
  const [running, setRunning] = useState(false);

  const endAt = useRef(null);
  const callbackRef = useRef(onSessionComplete);
  const completedRef = useRef(false);

  useEffect(() => {
    callbackRef.current = onSessionComplete;
  }, [onSessionComplete]);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((endAt.current - Date.now()) / 1000)
      );

      setRemaining(secondsLeft);

      if (secondsLeft === 0 && !completedRef.current) {
        completedRef.current = true;
        setRunning(false);
        callbackRef.current(DURATION);
      }
    }, 250);

    return () => clearInterval(interval);
  }, [running]);

  function startTimer() {
    const seconds = remaining > 0 ? remaining : DURATION;

    completedRef.current = false;
    endAt.current = Date.now() + seconds * 1000;

    setRemaining(seconds);
    setRunning(true);
  }

  function pauseTimer() {
    if (endAt.current) {
      setRemaining(
        Math.max(
          0,
          Math.ceil((endAt.current - Date.now()) / 1000)
        )
      );
    }

    setRunning(false);
  }

  function resetTimer() {
    setRunning(false);
    completedRef.current = false;
    setRemaining(DURATION);
    endAt.current = null;
  }

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  const formattedTime =
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;

  const percentage = ((DURATION - remaining) / DURATION) * 100;

  return (
    <div className="rounded-2xl border border-violet-100 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Timer size={19} className="text-violet-600" />
            <h3 className="font-bold text-slate-900">
              Focus session
            </h3>
          </div>

          <p className="mt-1 text-xs text-slate-400">
            25 minutes of focused learning.
          </p>
        </div>

        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
          {running ? "Session active" : "Pomodoro"}
        </span>
      </div>

      <div className="mt-6 flex flex-col items-center">
        <div
          className="relative flex h-44 w-44 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#8b5cf6 ${percentage}%, #f1f0f5 ${percentage}% 100%)`,
          }}
        >
          <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
            <span className="text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
              {formattedTime}
            </span>
            <span className="mt-1 text-xs text-slate-400">
              {running ? "Stay focused" : "Ready when you are"}
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          {!running ? (
            <button
              onClick={startTimer}
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <Play size={17} fill="currentColor" />
              {remaining === DURATION ? "Start focus" : remaining === 0 ? "Start again" : "Resume"}
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              <Pause size={17} />
              Pause
            </button>
          )}

          <button
            onClick={resetTimer}
            className="rounded-xl border border-slate-200 p-3 text-slate-500 transition hover:bg-slate-50"
            title="Reset timer"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        {remaining === 0 && (
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={18} />
            Session complete! +25 XP
          </div>
        )}

        <p className="mt-4 text-center text-xs text-slate-400">
          Complete the session to earn 25 XP and add 25 minutes to your study wallet.
        </p>
      </div>
    </div>
  );
}
