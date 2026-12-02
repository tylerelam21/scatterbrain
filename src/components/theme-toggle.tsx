"use client";

import { useEffect, useState } from "react";

// The glyph is only ~15×20, so the button pads it out to at least WCAG
// 2.2's 24×24 target size (SC 2.5.8); negative margins keep the row from
// growing. The mobile menu passes a larger, thumb-sized className.
export function ThemeToggle({
  className = "-my-0.5 inline-flex h-6 w-6 items-center justify-center",
}: {
  className?: string;
}) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    const sync = () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      setTheme(current);
    };
    const id = setTimeout(sync, 0);
    return () => clearTimeout(id);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing / storage disabled — theme just won't persist.
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={`${className} text-muted hover:text-ink`}
    >
      {theme === "dark" ? "☾" : "☀"}
    </button>
  );
}
