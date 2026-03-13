import { useState } from "react";
import { useTasks } from "../context/AuthContext";

const CATEGORIES = ["Work", "Study", "Personal", "Health", "Other"];
const PRIORITIES = ["Low", "Medium", "High"];

export default function Tasks() {
  const { state, dispatch } = useTasks();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");
  const [errors, setErrors] = useState({});
  const [filter, setFilter] = useState("all");

  function handleAdd(e) {
    e.preventDefault();
    const errs = {};
    if (!title.trim()) errs.title = "Task title is required.";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    dispatch({ type: "ADD_TASK", payload: { title: title.trim(), category, priority } });
    setTitle(""); setErrors({});
  }

  const tasks = state.tasks;
  const filtered = tasks.filter(t => {
    if (filter === "pending") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });
  const allCount = tasks.length;
  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="page">
      <div className="page-eyebrow">TASK MANAGER</div>
      <h1 className="page-title">My Tasks</h1>

      <div className="task-card">
        <div className="add-task-title">Add New Task</div>
        <form onSubmit={handleAdd} noValidate>
          <div className="form-group">
            <label className="form-label">TASK TITLE</label>
            <input
              className={`form-input ${errors.title ? "form-input--error" : ""}`}
              placeholder="What needs to be done?"
              value={title}
              onChange={e => { setTitle(e.target.value); setErrors(p => ({ ...p, title: "" })); }}
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>
          <div className="task-meta-row">
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">CATEGORY</label>
              <select className="form-input form-select" value={category} onChange={e => setCategory(e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">PRIORITY</label>
              <div className="priority-toggle">
                {PRIORITIES.map(p => (
                  <button
                    key={p} type="button"
                    className={`priority-btn ${priority === p ? `priority-btn--active priority-btn--${p.toLowerCase()}` : ""}`}
                    onClick={() => setPriority(p)}
                  >{p}</button>
                ))}
              </div>
            </div>
          </div>
          <button type="submit" className="add-task-btn">+ Add Task</button>
        </form>
      </div>

      <div className="filter-row">
        <button className={`filter-chip ${filter === "all" ? "filter-chip--active" : ""}`} onClick={() => setFilter("all")}>All ({allCount})</button>
        <button className={`filter-chip ${filter === "pending" ? "filter-chip--active" : ""}`} onClick={() => setFilter("pending")}>Pending ({pendingCount})</button>
        <button className={`filter-chip ${filter === "completed" ? "filter-chip--active" : ""}`} onClick={() => setFilter("completed")}>Completed ({completedCount})</button>
      </div>

      <ul className="task-list">
        {filtered.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? "task-item--done" : ""}`}>
            <button
              className={`task-checkbox ${task.completed ? "task-checkbox--checked" : ""}`}
              onClick={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}
            >
              {task.completed && <span className="check-mark">✓</span>}
            </button>
            <div className="task-info">
              <span className={`task-title-text ${task.completed ? "task-strikethrough" : ""}`}>{task.title}</span>
              <div className="task-tags">
                <span className="tag tag-category">{task.category}</span>
                <span className={`tag tag-priority tag-${task.priority.toLowerCase()}`}>{task.priority}</span>
              </div>
            </div>
            <div className="task-actions">
              <button
                className={`action-btn ${task.completed ? "action-btn--undo" : "action-btn--done"}`}
                onClick={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}
              >
                {task.completed ? "Undo" : "Done"}
              </button>
              <button className="action-btn action-btn--del" onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}>Del</button>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="empty-msg">
            {filter === "completed" ? "No completed tasks." : filter === "pending" ? "All done! 🎉" : "No tasks yet."}
          </li>
        )}
      </ul>
    </div>
  );
}