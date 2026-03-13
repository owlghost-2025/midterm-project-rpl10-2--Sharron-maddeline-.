import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const { dispatch } = useAuth();
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (!email.trim()) e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Please enter a valid email.";
    if (!password.trim()) e.password = "Password is required.";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const name = email.split("@")[0];
    dispatch({ type: "LOGIN", payload: { email, name, avatar: name[0].toUpperCase() } });
    navigate("/dashboard");
  }

  return (
    <div className="login-page">
      <div className="login-bg-grid" />
      <div className="login-container">
        <h1 className="login-title">Welcome back<span className="dot">.</span></h1>
        <p className="login-sub">Sign in to your workspace</p>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label">EMAIL</label>
            <input
              type="email"
              className={`form-input ${errors.email ? "form-input--error" : ""}`}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: "" })); }}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">PASSWORD</label>
            <input
              type="password"
              className={`form-input ${errors.password ? "form-input--error" : ""}`}
              placeholder="••••••••"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: "" })); }}
            />
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>
          <button type="submit" className="login-btn">Sign in →</button>
        </form>
        <p className="login-hint">Use any email + password to continue</p>
      </div>
    </div>
  );
}