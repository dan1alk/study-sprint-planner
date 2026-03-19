import { useEffect, useMemo, useState } from "react";

function parseMode(mode) {
  if (mode === "25/5") return { work: 25 * 60, break: 5 * 60 };
  if (mode === "50/10") return { work: 50 * 60, break: 10 * 60 };
  // custom default (can be extended later)
  return { work: 30 * 60, break: 5 * 60 };
}

function format(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export default function SprintTimer({ mode }) {
  const { work, break: br } = useMemo(() => parseMode(mode), [mode]);

  const [phase, setPhase] = useState("work"); // work | break
  const [seconds, setSeconds] = useState(work);
  const [running, setRunning] = useState(false);

  // when mode changes, reset timer
  useEffect(() => {
    setRunning(false);
    setPhase("work");
    setSeconds(work);
  }, [work]);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          // switch phase
          if (phase === "work") {
            setPhase("break");
            return br;
          } else {
            setPhase("work");
            return work;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [running, phase, work, br]);

  function handleStartPause() {
    setRunning((v) => !v);
  }

  function handleReset() {
    setRunning(false);
    setPhase("work");
    setSeconds(work);
  }

  return (
    <div className="timerBox">
      <div className="timerTop">
        <span className="pill">{phase.toUpperCase()}</span>
        <span className="pill">{mode.toUpperCase()}</span>
      </div>

      <div className="timerValue">{format(seconds)}</div>

      <div className="modeRow">
        <button className="btn btnPrimary" onClick={handleStartPause} type="button">
          {running ? "Pause" : "Start"}
        </button>
        <button className="btn" onClick={handleReset} type="button">
          Reset
        </button>
      </div>
    </div>
  );
}