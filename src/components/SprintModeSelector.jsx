export default function SprintModeSelector({ mode, setMode }) {
  return (
    <div className="modeRow">
      <button
        className={mode === "25/5" ? "btn btnPrimary" : "btn"}
        onClick={() => setMode("25/5")}
        type="button"
      >
        25 / 5
      </button>

      <button
        className={mode === "50/10" ? "btn btnPrimary" : "btn"}
        onClick={() => setMode("50/10")}
        type="button"
      >
        50 / 10
      </button>

      <button
        className={mode === "custom" ? "btn btnPrimary" : "btn"}
        onClick={() => setMode("custom")}
        type="button"
      >
        Custom
      </button>
    </div>
  );
}