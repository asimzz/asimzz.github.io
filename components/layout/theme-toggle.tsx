"use client";

import { useTheme } from "next-themes";
import { LuMoon, LuSun } from "react-icons/lu";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      // A static label: the resolved theme is unknown during server render, so
      // deriving the text from it would mismatch on hydration.
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="text-ink-muted hover:text-ink hover:bg-ink/5 flex size-8 items-center justify-center rounded-md transition-colors"
    >
      {/* Both icons render; the active colour scheme decides which is visible,
          so no post-hydration state is needed. */}
      <LuMoon className="size-4 translate-y-px dark:hidden" aria-hidden />
      <LuSun className="hidden size-4 translate-y-px dark:block" aria-hidden />
    </button>
  );
}
