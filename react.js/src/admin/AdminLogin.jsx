import { useState } from "react";
import { api } from "../api.js";

export default function AdminLogin({ onLogin, onBack }) {
  const [creds, setCreds] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    const username = (creds.username || "").trim();
    const password = creds.password || "";

    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.login({
        username,
        password,
      });

      if (response && response.token) {
        localStorage.setItem("token", response.token);
        if (response.sessionId) {
          localStorage.setItem("sessionId", response.sessionId);
        }
        if (response.username) {
          localStorage.setItem("adminUsername", response.username);
        }
        onLogin();
      } else {
        setError("Login failed. No token received from server.");
      }
    } catch (err) {
      setError(err.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const update = (field) => (e) => {
    if (error) setError("");
    setCreds({ ...creds, [field]: e.target.value });
  };

  return (
    <div className="admin-login">
      <div className="login-box">
        <div className="login-logo" style={{ textAlign: "center", marginBottom: "1.25rem" }}>
          <img
            src="/logo-light.png"
            alt="HorizonStudio"
            style={{
              height: "60px",
              width: "auto",
              display: "inline-block",
            }}
          />
        </div>
        <div className="login-sub">Admin Portal</div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginBottom: "1rem" }}>
            <label
              htmlFor="admin-username"
              style={{
                display: "block",
                fontSize: "0.7rem",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.45)",
                marginBottom: "0.4rem",
                fontWeight: 500,
              }}
            >
              Username
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              className="login-input"
              placeholder="e.g. horizonstudio or admin"
              value={creds.username}
              onChange={update("username")}
              autoComplete="username"
              autoFocus
              disabled={loading}
              required
            />
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label
              htmlFor="admin-password"
              style={{
                display: "block",
                fontSize: "0.7rem",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.45)",
                marginBottom: "0.4rem",
                fontWeight: 500,
              }}
            >
              Password
            </label>
            <div className="password-input-wrap">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                className="login-input"
                placeholder="Enter password"
                value={creds.password}
                onChange={update("password")}
                autoComplete="current-password"
                disabled={loading}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                title={showPassword ? "Hide password" : "Show password"}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? "👁️" : "🔒"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Authenticating..." : "Sign In to Admin Panel"}
          </button>
        </form>

        {error && <div className="login-err" role="alert">{error}</div>}

        {onBack && (
          <button
            type="button"
            className="login-back-btn"
            onClick={onBack}
          >
            ← Return to Website
          </button>
        )}
      </div>
    </div>
  );
}
