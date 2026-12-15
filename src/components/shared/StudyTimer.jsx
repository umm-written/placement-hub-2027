
import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Timer,
  CheckCircle2,
} from "lucide-react";

const DURATION = 25 * 60;
const TIMER_STORAGE_KEY = "placement-hub-focus-session-v1";

function loadSavedTimerSession() {
  try {
    const saved = localStorage.getItem(TIMER_STORAGE_KEY);

    if (!saved) {
      return {
        remaining: DURATION,
        running: false,
        endAt: null,
        taskId: null,
        recordedSeconds: 0,
      };
    }

    const session = JSON.parse(saved);

    if (!session || typeof session !== "object") {
      throw new Error("Invalid saved timer session");
    }

    const validRemaining =
      Number.isFinite(session.remaining)
        ? Math.max(0, Math.min(DURATION, session.remaining))
        : DURATION;

    const validTaskId =
      typeof session.taskId === "string"
        ? session.taskId
        : null;

    const validRecordedSeconds =
      Number.isFinite(session.recordedSeconds)
        ? Math.max(
            0,
            Math.min(DURATION, session.recordedSeconds)
          )
        : 0;

    if (
      session.running === true &&
      Number.isFinite(session.endAt)
    ) {
      const restoredRemaining = Math.max(
        0,
        Math.ceil((session.endAt - Date.now()) / 1000)
      );

      return {
        remaining: Math.min(DURATION, restoredRemaining),
        running: true,
        endAt: session.endAt,
        taskId: validTaskId,
        recordedSeconds: validRecordedSeconds,
      };
    }

    return {
      remaining: validRemaining,
      running: false,
      endAt: null,
      taskId: validTaskId,
      recordedSeconds: validRecordedSeconds,
    };
  } catch (error) {
    console.error("Could not restore focus session:", error);

    try {
      localStorage.removeItem(TIMER_STORAGE_KEY);
    } catch {
      // Storage may be unavailable.
    }

    return {
      remaining: DURATION,
      running: false,
      endAt: null,
      taskId: null,
      recordedSeconds: 0,
    };
  }
}

export default function StudyTimer({
  tasks = [],
  selectedTaskId = "",
  onTaskChange,
  onSessionComplete,
  onSessionPartial,
}) {
  const [savedSession] = useState(loadSavedTimerSession);

  const [remaining, setRemaining] = useState(
    savedSession.remaining
  );

  const [running, setRunning] = useState(
    savedSession.running
  );

  const endAt = useRef(savedSession.endAt);
  const callbackRef = useRef(onSessionComplete);
  const selectedTaskRef = useRef(selectedTaskId);
  const sessionTaskIdRef = useRef(savedSession.taskId);
  const completedRef = useRef(false);
  const recordedSecondsRef = useRef(savedSession.recordedSeconds ?? 0);

  const partialCallbackRef = useRef(onSessionPartial);

  useEffect(() => {
    partialCallbackRef.current = onSessionPartial;
  }, [onSessionPartial]);

  useEffect(() => {
    callbackRef.current = onSessionComplete;
  }, [onSessionComplete]);

  useEffect(() => {
    selectedTaskRef.current = selectedTaskId;
  }, [selectedTaskId]);

  // Restore the task selection when recovering a saved session.
  useEffect(() => {
    const restoredTaskId = savedSession.taskId;

    if (!restoredTaskId) return;

    const taskExists = tasks.some(
      task => task.id === restoredTaskId
    );

    if (taskExists) {
      onTaskChange?.(restoredTaskId);
    } else {
      sessionTaskIdRef.current = null;
    }
  }, [savedSession.taskId, tasks, onTaskChange]);

  // Persist the current timer state.
  useEffect(() => {
    try {
      localStorage.setItem(
        TIMER_STORAGE_KEY,
        JSON.stringify({
          remaining,
          running,
          endAt: running ? endAt.current : null,
          taskId: sessionTaskIdRef.current,
          recordedSeconds: recordedSecondsRef.current,
        })
      );
    } catch (error) {
      console.error("Could not save focus session:", error);
    }
  }, [remaining, running]);

  // Run the countdown and complete expired sessions.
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

        const taskId = sessionTaskIdRef.current;

        const remainingToRecord = Math.max(
          0,
          DURATION - recordedSecondsRef.current
        );

        endAt.current = null;
        sessionTaskIdRef.current = null;
        recordedSecondsRef.current = 0;

        callbackRef.current?.(remainingToRecord, taskId);
      }
    }, 250);

    return () => clearInterval(interval);
  }, [running]);

  function recordPartialTime(remainingSeconds) {
    const elapsedSeconds = DURATION - remainingSeconds;
    const unrecordedSeconds = Math.max(
      0,
      elapsedSeconds - recordedSecondsRef.current
    );

    if (unrecordedSeconds > 0) {
      partialCallbackRef.current?.(
        unrecordedSeconds,
        sessionTaskIdRef.current,
      );

      recordedSecondsRef.current = elapsedSeconds;
    }
  }

  function startTimer() {
    const seconds = remaining > 0 ? remaining : DURATION;

    completedRef.current = false;

    if (!sessionTaskIdRef.current) {
      sessionTaskIdRef.current =
        selectedTaskRef.current || null;
    }

    endAt.current = Date.now() + seconds * 1000;

    setRemaining(seconds);
    setRunning(true);
  }

  function pauseTimer() {
    if (endAt.current) {
      const nextRemaining = Math.max(
        0,
        Math.ceil((endAt.current - Date.now()) / 1000)
      );

      setRemaining(nextRemaining);
      recordPartialTime(nextRemaining);
    }

    endAt.current = null;
    setRunning(false);
  }

  function resetTimer() {
    const currentRemaining = endAt.current
      ? Math.max(
          0,
          Math.ceil((endAt.current - Date.now()) / 1000)
        )
      : remaining;

    recordPartialTime(currentRemaining);

    setRunning(false);
    completedRef.current = false;
    setRemaining(DURATION);

    endAt.current = null;
    sessionTaskIdRef.current = null;
    recordedSecondsRef.current = 0;

    try {
      localStorage.removeItem(TIMER_STORAGE_KEY);
    } catch (error) {
      console.error("Could not clear focus session:", error);
    }
  }

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  const formattedTime =
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;

  const percentage =
    ((DURATION - remaining) / DURATION) * 100;

  return (
    <div className="ph-panel p-5 sm:p-7">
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

      <div className="mt-5">
        <label
          htmlFor="focus-task"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Track this session against a task
        </label>

        <select
          id="focus-task"
          value={selectedTaskId}
          onChange={(e) => onTaskChange?.(e.target.value)}
          disabled={running}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed disabled:bg-slate-50"
        >
          <option value="">No task selected</option>

          {tasks.map((task) => (
            <option key={task.id} value={task.id}>
              {task.title}
            </option>
          ))}
        </select>

        <p className="mt-2 text-xs text-slate-400">
          You can change the task before starting a session.
        </p>
      </div>

      <div className="mt-6 flex flex-col items-center">
        <div
          className="relative flex h-48 w-48 items-center justify-center sm:h-52 sm:w-52 rounded-full"
          style={{
            background: `conic-gradient(#285640 ${percentage}%, #e5e1d7 ${percentage}% 100%)`,
          }}
        >
          <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-[#fefdf9] sm:h-44 sm:w-44">
            <span className="text-4xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-5xl">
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
              {remaining === DURATION
                ? "Start focus"
                : remaining === 0
                  ? "Start again"
                  : "Resume"}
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
