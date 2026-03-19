export default function StatsPanel({ tasks }) {
  // reduce() (required)
  const summary = tasks.reduce(
    (acc, t) => {
      acc.total += 1;
      acc.totalMinutes += t.minutes;

      if (t.done) acc.done += 1;

      // category grouping
      acc.byCategory[t.category] = (acc.byCategory[t.category] || 0) + 1;

      return acc;
    },
    { total: 0, done: 0, totalMinutes: 0, byCategory: {} }
  );

  const completion = summary.total === 0 ? 0 : Math.round((summary.done / summary.total) * 100);

  return (
    <div className="stats">
      <div className="statCard">
        <div className="statNum">{summary.total}</div>
        <div className="statLabel">Tasks</div>
      </div>

      <div className="statCard">
        <div className="statNum">{summary.done}</div>
        <div className="statLabel">Completed</div>
      </div>

      <div className="statCard">
        <div className="statNum">{completion}%</div>
        <div className="statLabel">Completion</div>
      </div>

      <div className="statCard">
        <div className="statNum">{summary.totalMinutes}</div>
        <div className="statLabel">Total planned minutes</div>
      </div>

      <div className="statCard statWide">
        <div className="statLabel">By category</div>
        <div className="statMeta">
          {Object.keys(summary.byCategory).length === 0
            ? "No data yet"
            : Object.entries(summary.byCategory)
                .map(([k, v]) => `${k}: ${v}`)
                .join(" • ")}
        </div>
      </div>
    </div>
  );
}