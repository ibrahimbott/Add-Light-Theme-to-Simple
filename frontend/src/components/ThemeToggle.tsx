import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="
        relative inline-flex items-center justify-center
        w-10 h-10 rounded-full
        bg-secondary hover:bg-accent
        border border-border
        text-foreground
        transition-all duration-300
        hover:scale-110 hover:shadow-lg
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background
        group
      "
    >
      {/* Sun icon – visible in dark mode (click to switch to light) */}
      <Sun
        className={`
          h-[1.2rem] w-[1.2rem]
          absolute
          transition-all duration-300
          ${theme === "dark"
            ? "rotate-0 scale-100 opacity-100"
            : "rotate-90 scale-0 opacity-0"
          }
          text-yellow-400
        `}
      />
      {/* Moon icon – visible in light mode (click to switch to dark) */}
      <Moon
        className={`
          h-[1.2rem] w-[1.2rem]
          absolute
          transition-all duration-300
          ${theme === "light"
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-0 opacity-0"
          }
          text-slate-700
        `}
      />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
};

export default ThemeToggle;
