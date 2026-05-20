import { useEffect, useState } from "react";
import "./App.css";

const themes = {
  light: {
    bg: "#ffffff",
    text: "#111111",
    card: "#f4f4f4",
  },
  dark: {
    bg: "#0b1020",
    text: "#f8fafc",
    card: "#111827",
  },
};

const accents = ["#3b82f6", "#22c55e", "#ef4444", "#a855f7"];

export default function App() {
  const [mode, setMode] = useState("light");
  const [accent, setAccent] = useState("#3b82f6");

  // Load saved theme
  useEffect(() => {
    const savedMode = localStorage.getItem("mode");
    const savedAccent = localStorage.getItem("accent");

    if (savedMode) setMode(savedMode);
    if (savedAccent) setAccent(savedAccent);
  }, []);

  // Apply theme to root
  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--bg", themes[mode].bg);
    root.style.setProperty("--text", themes[mode].text);
    root.style.setProperty("--card", themes[mode].card);
    root.style.setProperty("--accent", accent);

    localStorage.setItem("mode", mode);
    localStorage.setItem("accent", accent);
  }, [mode, accent]);

  return (
    <div className="app">
      <div class="glow g1"></div>
      <div class="glow g2"></div>
      <header className="header">
        <button
          className="toggleBtn"
          onClick={() => setMode(mode === "light" ? "dark" : "light")}
        >
          Switch to {mode === "light" ? "Dark" : "Light"}
        </button>
      </header>

      <main className="grid">
        <div className="card">
          <h3>UI Card</h3>
          <p>
            This card adapts dynamically using CSS variables. No hardcoded theme.
          </p>
          <button className="btn">Primary Action</button>
        </div>

        <div className="card">
          <h3>Why this matters?</h3>
          <p>
            Real-world apps use design tokens instead of static colors.
          </p>
        </div>

        <div className="card">
          <h3>Persistence</h3>
          <p>Theme is saved using localStorage.</p>
        </div>
      </main>
    </div>
  );
}