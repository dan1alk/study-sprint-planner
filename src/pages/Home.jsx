import { useMemo, useState } from "react";

import SectionTitle from "../components/SectionTitle";
import SprintModeSelector from "../components/SprintModeSelector";
import SprintTimer from "../components/SprintTimer";

import TaskFormV2 from "../components/TaskFormV2";
import TaskFilters from "../components/TaskFilters";
import TaskList from "../components/TaskList";
import StatsPanel from "../components/StatsPanel";

export default function Home() {
  // state (required)
  const [mode, setMode] = useState("25/5");

  // tasks data
  const [tasks, setTasks] = useState([]);

  // filters/search/sort (required)
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all"); // all | active | done
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");

  // callbacks (required) — passed via props
  function addTask(payload) {
    // destructuring + variables/data types
    const { title, category, minutes, priority } = payload;

    const newTask = {
      id: crypto.randomUUID(),
      title,
      category,
      minutes,
      priority,
      done: false,
      createdAt: Date.now(),
    };

    // spread operator (required)
    setTasks((prev) => [newTask, ...prev]);
  }

  function toggleDone(id) {
    // map() (required)
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function removeTask(id) {
    // filter() (required)
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  // filter/search/sort logic (required)
  const visibleTasks = useMemo(() => {
    const q = search.trim().toLowerCase();

    let filtered = tasks;

    // conditional logic
    if (q) {
      filtered = filtered.filter((t) => t.title.toLowerCase().includes(q));
    }

    if (status === "active") {
      filtered = filtered.filter((t) => !t.done);
    } else if (status === "done") {
      filtered = filtered.filter((t) => t.done);
    }

    if (category !== "all") {
      filtered = filtered.filter((t) => t.category === category);
    }

    // sort (user action)
    const sorted = [...filtered]; // spread (required)

    sorted.sort((a, b) => {
      if (sort === "oldest") return a.createdAt - b.createdAt;
      if (sort === "minutes_desc") return b.minutes - a.minutes;
      if (sort === "minutes_asc") return a.minutes - b.minutes;
      // newest default
      return b.createdAt - a.createdAt;
    });

    return sorted;
  }, [tasks, search, status, category, sort]);

  return (
    <div className="container">
      <SectionTitle title="Sprint Settings" subtitle="Pick a sprint mode and start the timer." />
      <SprintModeSelector mode={mode} setMode={setMode} />
      <SprintTimer mode={mode} />

      <SectionTitle title="Add a Task" subtitle="Use the form (3+ fields) to create a study task." />
      <TaskFormV2 onAdd={addTask} />

      <SectionTitle
        title="Task List"
        subtitle="Search, filter, and sort tasks. Toggle completed tasks and delete items."
      />
      <TaskFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />

      <TaskList tasks={visibleTasks} onToggleDone={toggleDone} onRemove={removeTask} />

      <SectionTitle title="Stats" subtitle="Calculated dynamically using array methods." />
      <StatsPanel tasks={tasks} />
    </div>
  );
}