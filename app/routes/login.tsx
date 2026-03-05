import React from "react";
import { useNavigate } from "react-router";
import type { Route } from "./+types/login";
import { defaultSettings } from "~/data/settings";
import { PuzzleLock } from "~/components/puzzle-lock";
import { CrocodileMascot } from "~/components/crocodile-mascot";
import styles from "./login.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login - Wakey-Wakey" },
    { name: "description", content: "Solve the puzzle to enter Wakey-Wakey" },
  ];
}

const SESSION_DURATION = 28 * 24 * 60 * 60 * 1000; // 4 weeks

function useMousePos() {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  React.useEffect(() => {
    const h = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, []);
  return pos;
}

export default function Login() {
  const navigate = useNavigate();
  const mousePos = useMousePos();
  const [puzzleSolved, setPuzzleSolved] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(false);
  const [error, setError] = React.useState("");
  const [shaking, setShaking] = React.useState(false);

  React.useEffect(() => {
    const sessionExpiry = localStorage.getItem("wakeySessionExpiry");
    if (sessionExpiry && Date.now() < parseInt(sessionExpiry)) {
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!puzzleSolved) {
      setError("Solve the puzzle first! 🧩");
      return;
    }
    setError("");

    if (password === defaultSettings.adminPassword) {
      if (rememberMe) {
        localStorage.setItem("wakeySessionExpiry", (Date.now() + SESSION_DURATION).toString());
      }
      navigate("/");
    } else {
      setError("Wrong password! 🔒");
      setShaking(true);
      setTimeout(() => setShaking(false), 600);
    }
  };

  return (
    <main className={styles.container}>
      {/* Background blobs */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />

      <div className={`${styles.card} ${shaking ? styles.shake : ""}`}>
        {/* Mascot with eye tracking */}
        <div className={styles.mascotWrapper}>
          <CrocodileMascot
            size={100}
            sleeping={false}
            mousePos={mousePos}
          />
        </div>

        <div className={styles.header}>
          <h1 className={styles.title}>Welcome Back!</h1>
          <p className={styles.subtitle}>Complete the puzzle, then enter your password 🧩</p>
        </div>

        {/* Puzzle step */}
        <div className={styles.puzzleSection}>
          <PuzzleLock onSolved={() => setPuzzleSolved(true)} />
        </div>

        {/* Password step — revealed after puzzle */}
        <form
          className={`${styles.form} ${puzzleSolved ? styles.formVisible : styles.formHidden}`}
          onSubmit={handleSubmit}
        >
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
              autoFocus={puzzleSolved}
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

        {!puzzleSolved && error && (
          <div className={styles.error} style={{ marginTop: "var(--space-3)" }}>{error}</div>
        )}
      </div>
    </main>
  );
}
