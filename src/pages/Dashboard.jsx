import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/AuthContext";

export default function Dashboard() {
  const { state: auth } = useAuth();
  const { state: taskState } = useTasks();
  const navigate = useNavigate();

  const tasks = taskState.tasks;
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
  const recent = tasks.slice(0, 5);

  return (
    <div className="page">
      <div className="page-eyebrow">DASHBOARD</div>
      <h1 className="page-title">Hey, <span className="text-cyan">{auth.user?.name}</span></h1>
      <p className="page-email">{auth.user?.email}</p>

      <div className="dash-stats">
        <div className="stat-box">
          <div className="stat-num text-purple">{total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-box">
          <div className="stat-num text-cyan">{completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-box">
          <div className="stat-num text-red">{pending}</div>
          <div className="stat-label">Pending</div>
        </div>
      </div>

      <div className="dash-card">
        <div className="completion-header">
          <span className="completion-label">Completion Rate</span>
          <span className="completion-pct text-cyan">{rate}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${rate}%` }} />
        </div>
      </div>

      <div className="dash-card">
        <div className="recent-header">
          <span className="recent-label">Recent Tasks</span>
          <button className="view-all" onClick={() => navigate("/tasks")}>View all +</button>
        </div>
        <ul className="recent-list">
          {recent.map(task => (
            <li key={task.id} className="recent-item">
              <span className={`recent-dot ${task.completed ? "dot-green" : "dot-red"}`} />
              <span className={`recent-title ${task.completed ? "done-text" : ""}`}>{task.title}</span>
              <span className={`priority-tag priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
            </li>
          ))}
          {recent.length === 0 && <li className="empty-msg">No tasks yet.</li>}
        </ul>
      </div>
    </div>
  );
}