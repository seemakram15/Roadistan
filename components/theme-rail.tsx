"use client";

import { useEffect, useState } from "react";

type ThemeToken = {
  name: string;
  label: string;
  description: string;
  mode: "standard" | "glass";
  bg: string;
  bgSoft: string;
  panel: string;
  panelStrong: string;
  surface: string;
  surfaceSoft: string;
  surfaceStrong: string;
  line: string;
  text: string;
  muted: string;
  ink: string;
  accent: string;
  accent2: string;
  accent3: string;
};

const themes: ThemeToken[] = [
  {
    name: "sand",
    label: "Warm dune",
    description: "Soft sand, teal accents, and calm travel editorial energy.",
    mode: "standard",
    bg: "#f7f2ea",
    bgSoft: "#fffaf2",
    panel: "rgba(255, 255, 255, 0.84)",
    panelStrong: "rgba(255, 255, 255, 0.96)",
    surface: "rgba(255, 255, 255, 0.9)",
    surfaceSoft: "rgba(255, 250, 242, 0.9)",
    surfaceStrong: "rgba(255, 255, 255, 0.98)",
    line: "rgba(47, 59, 84, 0.12)",
    text: "#13233a",
    muted: "#65748b",
    ink: "#13233a",
    accent: "#1e6f67",
    accent2: "#c48a2a",
    accent3: "#de9f59",
  },
  {
    name: "black",
    label: "Black theme",
    description: "Deep midnight surfaces with bright, high-contrast travel text.",
    mode: "standard",
    bg: "#06090f",
    bgSoft: "#0b1220",
    panel: "rgba(10, 14, 22, 0.86)",
    panelStrong: "rgba(12, 18, 29, 0.96)",
    surface: "rgba(12, 18, 29, 0.9)",
    surfaceSoft: "rgba(14, 21, 35, 0.94)",
    surfaceStrong: "rgba(14, 21, 35, 0.98)",
    line: "rgba(255, 255, 255, 0.14)",
    text: "#f5f7fb",
    muted: "#b8c4d6",
    ink: "#0a0f18",
    accent: "#7ce2c3",
    accent2: "#f5d08b",
    accent3: "#ff8d70",
  },
  {
    name: "neumorphism",
    label: "Neumorphism",
    description: "Raised cards, soft shadows, and quiet contrast.",
    mode: "standard",
    bg: "#e7ebf2",
    bgSoft: "#f3f6fb",
    panel: "rgba(236, 241, 248, 0.96)",
    panelStrong: "rgba(247, 250, 255, 0.98)",
    surface: "rgba(238, 243, 250, 0.98)",
    surfaceSoft: "rgba(244, 247, 252, 0.98)",
    surfaceStrong: "rgba(250, 252, 255, 1)",
    line: "rgba(64, 83, 110, 0.12)",
    text: "#203046",
    muted: "#65748f",
    ink: "#1a2a3f",
    accent: "#5d79b8",
    accent2: "#93a9d3",
    accent3: "#c2d0ea",
  },
  {
    name: "glassmorphism",
    label: "Glassmorphism",
    description: "Luminous glass panels over a midnight backdrop.",
    mode: "glass",
    bg: "#0d1728",
    bgSoft: "#13233f",
    panel: "rgba(255, 255, 255, 0.12)",
    panelStrong: "rgba(255, 255, 255, 0.18)",
    surface: "rgba(255, 255, 255, 0.08)",
    surfaceSoft: "rgba(255, 255, 255, 0.12)",
    surfaceStrong: "rgba(255, 255, 255, 0.18)",
    line: "rgba(255, 255, 255, 0.2)",
    text: "#f5f8ff",
    muted: "#c3d0ea",
    ink: "#0e1728",
    accent: "#7ce2c3",
    accent2: "#90d9ff",
    accent3: "#f0c66b",
  },
  {
    name: "brutalist",
    label: "Brutalist",
    description: "Sharp contrast, retro-web energy, and bold edges.",
    mode: "standard",
    bg: "#f7efde",
    bgSoft: "#fff9ec",
    panel: "rgba(255, 255, 255, 0.95)",
    panelStrong: "rgba(255, 255, 255, 1)",
    surface: "rgba(255, 255, 255, 0.95)",
    surfaceSoft: "rgba(255, 249, 235, 1)",
    surfaceStrong: "rgba(255, 255, 255, 1)",
    line: "#121212",
    text: "#101010",
    muted: "#4c4c4c",
    ink: "#101010",
    accent: "#ff4d2f",
    accent2: "#121212",
    accent3: "#f0c66b",
  },
  {
    name: "claymorphism",
    label: "Claymorphism",
    description: "Soft molded surfaces, pastel warmth, and rounded depth.",
    mode: "standard",
    bg: "#f0e2da",
    bgSoft: "#faefe8",
    panel: "rgba(255, 246, 240, 0.92)",
    panelStrong: "rgba(255, 252, 248, 0.98)",
    surface: "rgba(255, 247, 241, 0.96)",
    surfaceSoft: "rgba(255, 241, 233, 0.96)",
    surfaceStrong: "rgba(255, 252, 249, 1)",
    line: "rgba(126, 90, 73, 0.16)",
    text: "#4b352f",
    muted: "#7d6259",
    ink: "#4b352f",
    accent: "#d97b5b",
    accent2: "#7d9c87",
    accent3: "#e0b45d",
  },
  {
    name: "acid",
    label: "Acid graphic",
    description: "Neon accents, sharp contrast, and poster-like energy.",
    mode: "standard",
    bg: "#efff31",
    bgSoft: "#f7ff7c",
    panel: "rgba(255, 255, 255, 0.88)",
    panelStrong: "rgba(255, 255, 255, 0.98)",
    surface: "rgba(255, 255, 255, 0.92)",
    surfaceSoft: "rgba(247, 255, 124, 0.9)",
    surfaceStrong: "rgba(255, 255, 255, 1)",
    line: "#101010",
    text: "#101010",
    muted: "#444444",
    ink: "#101010",
    accent: "#ff2b84",
    accent2: "#0f0f0f",
    accent3: "#11a8fd",
  },
  {
    name: "mirage",
    label: "Mirage glass",
    description: "Transparent mirrored panels with sharp contrast and a sexy reflective sheen.",
    mode: "glass",
    bg: "#09111f",
    bgSoft: "#111c31",
    panel: "rgba(255, 255, 255, 0.08)",
    panelStrong: "rgba(255, 255, 255, 0.14)",
    surface: "rgba(255, 255, 255, 0.05)",
    surfaceSoft: "rgba(255, 255, 255, 0.08)",
    surfaceStrong: "rgba(255, 255, 255, 0.12)",
    line: "rgba(255, 255, 255, 0.18)",
    text: "#f7fbff",
    muted: "#c4d1e4",
    ink: "#090f18",
    accent: "#7ce2c3",
    accent2: "#f5d08b",
    accent3: "#8ed0ff",
  },
];

function applyTheme(theme: ThemeToken) {
  const root = document.documentElement;
  root.dataset.theme = theme.name;
  root.dataset.themeMode = theme.mode;
  root.style.setProperty("--bg", theme.bg);
  root.style.setProperty("--bg-soft", theme.bgSoft);
  root.style.setProperty("--panel", theme.panel);
  root.style.setProperty("--panel-strong", theme.panelStrong);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--surface-soft", theme.surfaceSoft);
  root.style.setProperty("--surface-strong", theme.surfaceStrong);
  root.style.setProperty("--line", theme.line);
  root.style.setProperty("--text", theme.text);
  root.style.setProperty("--muted", theme.muted);
  root.style.setProperty("--ink", theme.ink);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-2", theme.accent2);
  root.style.setProperty("--accent-3", theme.accent3);
}

export default function ThemeRail() {
  const [activeTheme, setActiveTheme] = useState(themes[0].name);

  useEffect(() => {
    const stored = window.localStorage.getItem("roadistan-theme");
    const theme = themes.find((entry) => entry.name === stored) ?? themes[0];
    applyTheme(theme);
    setActiveTheme(theme.name);
  }, []);

  const handleSelect = (theme: ThemeToken) => {
    applyTheme(theme);
    setActiveTheme(theme.name);
    window.localStorage.setItem("roadistan-theme", theme.name);
  };

  return (
    <>
      <aside className="fixed left-3 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col gap-3 rounded-full border border-white/60 bg-white/70 p-2 shadow-[0_16px_40px_rgba(19,35,58,0.14)] backdrop-blur-md">
          {themes.map((theme) => {
            const isActive = theme.name === activeTheme;
            return (
              <div key={theme.name} className="group relative flex items-center">
                <button
                  aria-label={`${theme.label} color theme`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-transparent transition duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  onClick={() => handleSelect(theme)}
                  type="button"
                  title={theme.label}
                >
                  <span
                    className={[
                      "block h-8 w-8 rounded-full border-2 shadow-sm transition",
                      isActive ? "scale-110 border-[var(--text)]" : "border-white/70",
                    ].join(" ")}
                    style={{
                      background: `linear-gradient(180deg, ${theme.accent}, ${theme.accent2})`,
                    }}
                  />
                </button>
                <div className="pointer-events-none absolute left-[3.2rem] z-10 w-max rounded-full border border-[var(--line)] bg-[var(--surface-strong)] px-3 py-1 text-xs font-medium text-[var(--text)] opacity-0 shadow-lg transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                  {theme.label}
                  <span className="ml-2 text-[10px] font-normal text-[var(--muted)]">{theme.description}</span>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      <aside className="fixed left-3 top-24 z-50 lg:hidden">
        <div className="flex flex-col gap-2 rounded-full border border-white/60 bg-white/80 p-2 shadow-[0_16px_40px_rgba(19,35,58,0.14)] backdrop-blur-md">
          {themes.map((theme) => {
            const isActive = theme.name === activeTheme;
            return (
              <div key={theme.name} className="group relative flex items-center">
                <button
                  aria-label={`${theme.label} color theme`}
                  className="flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  onClick={() => handleSelect(theme)}
                  type="button"
                  title={theme.label}
                >
                  <span
                    className={[
                      "block h-7 w-7 rounded-full border-2 shadow-sm transition",
                      isActive ? "scale-110 border-[var(--text)]" : "border-white/70",
                    ].join(" ")}
                    style={{
                      background: `linear-gradient(180deg, ${theme.accent}, ${theme.accent2})`,
                    }}
                  />
                </button>
                <div className="pointer-events-none absolute left-12 z-10 w-max rounded-full border border-[var(--line)] bg-[var(--surface-strong)] px-3 py-1 text-xs font-medium text-[var(--text)] opacity-0 shadow-lg transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                  {theme.label}
                  <span className="ml-2 text-[10px] font-normal text-[var(--muted)]">{theme.description}</span>
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
}
