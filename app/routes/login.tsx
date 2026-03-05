import React from "react";
import { useNavigate } from "react-router";
import type { Route } from "./+types/login";
import { defaultSettings } from "~/data/settings";
import styles from "./login.module.css";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Login - Wakey-Wakey" }, { name: "description", content: "Login to access Wakey-Wakey" }];
}

const SESSION_DURATION = 28 * 24 * 60 * 60 * 1000; // 4 weeks in milliseconds

export default function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    // Check if user has valid session
    const sessionExpiry = localStorage.getItem("wakeySessionExpiry");
    if (sessionExpiry && Date.now() < parseInt(sessionExpiry)) {
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password === defaultSettings.adminPassword) {
      if (rememberMe) {
        const expiryTime = Date.now() + SESSION_DURATION;
        localStorage.setItem("wakeySessionExpiry", expiryTime.toString());
      }
      navigate("/");
    } else {
      setError("Incorrect password. Please try again! 🔒");
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.icon}>🔐</div>
          <h1 className={styles.title}>Welcome Back!</h1>
          <p className={styles.subtitle}>Enter your password to continue</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
              placeholder="Enter your password"
              autoFocus
            />
          </div>

          <div className={styles.checkboxGroup}>
            <input
              id="remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={styles.checkbox}
            />
            <label htmlFor="remember" className={styles.checkboxLabel}>
              Remember me for 4 weeks
            </label>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" className={styles.button}>
            Login ✨
          </button>
        </form>
      </div>
    </main>
  );
}
