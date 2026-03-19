export default function TaskFilters({
  search,
  setSearch,
  status,
  setStatus,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <div className="filters">
      <input
        className="input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks..."
      />

      <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="done">Completed</option>
      </select>

      <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All categories</option>
        <option value="Reading">Reading</option>
        <option value="Vocabulary">Vocabulary</option>
        <option value="Coding">Coding</option>
        <option value="Revision">Revision</option>
      </select>

      <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="minutes_desc">Minutes (high → low)</option>
        <option value="minutes_asc">Minutes (low → high)</option>
      </select>
    </div>
  );
}