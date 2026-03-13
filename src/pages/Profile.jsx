import { useNavigate } from "react-router-dom";
import { useAuth, useTasks } from "../context/AuthContext";

export default function Profile() {
  const { state: auth, dispatch } = useAuth();
  const { state: taskState } = useTasks();
  const navigate = useNavigate();

  const tasks = taskState.tasks;
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const highCount = tasks.filter(t => t.priority === "High").length;
  const medCount = tasks.filter(t => t.priority === "Medium").length;
  const lowCount = tasks.filter(t => t.priority === "Low").length;
  const maxCount = Math.max(highCount, medCount, lowCount, 1);

  function handleSignOut() {
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  }

  return (
    <div className="page">
      <div className="page-eyebrow">PROFILE</div>
      <h1 className="page-title">Account</h1>

      <div className="profile-card">
        <div className="profile-top">
          <div className="profile-avatar">{auth.user?.avatar}</div>
          <div className="profile-info">
            <div className="profile-name">{auth.user?.name}</div>
            <div className="profile-email">{auth.user?.email}</div>
            <div className="profile-status"><span className="status-dot" />Logged In</div>
          </div>
        </div>

        <div className="profile-stats-grid">
          <div className="profile-stat-box">
            <div className="profile-stat-label">TOTAL TASKS</div>
            <div className="profile-stat-num text-purple">{total}</div>
          </div>
          <div className="profile-stat-box">
            <div className="profile-stat-label">COMPLETED</div>
            <div className="profile-stat-num text-cyan">{completed}</div>
          </div>
          <div className="profile-stat-box">
            <div className="profile-stat-label">PENDING</div>
            <div className="profile-stat-num text-red">{pending}</div>
          </div>
          <div className="profile-stat-box">
            <div className="profile-stat-label">COMPLETION</div>
            <div className="profile-stat-num text-purple">{rate}%</div>
          </div>
        </div>
      </div>

      <div className="profile-card">
        <div className="priority-breakdown-title">Tasks by Priority</div>
        <div className="priority-bars">
          {[
            { label: "High", count: highCount, cls: "bar-high" },
            { label: "Medium", count: medCount, cls: "bar-medium" },
            { label: "Low", count: lowCount, cls: "bar-low" },
          ].map(({ label, count, cls }) => (
            <div key={label} className="priority-bar-row">
              <span className={`bar-label bar-label--${label.toLowerCase()}`}>{label}</span>
              <div className="bar-track">
                <div className={`bar-fill ${cls}`} style={{ width: `${(count / maxCount) * 100}%` }} />
              </div>
              <span className="bar-count">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="signout-btn" onClick={handleSignOut}>Sign Out</button>
    </div>
  );
}