import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Cambiar tema"
      title={theme === "light" ? "Modo oscuro" : "Modo claro"}
      className="
        relative
        flex
        items-center
        justify-center

        w-8
        h-8
        sm:w-10
        sm:h-10

        rounded-lg
        bg-card
        border
        border-default
        shadow-theme
        transition-theme

        hover:border-[var(--primary)]
        hover:scale-105
        active:scale-95
        focus:outline-none
        focus:ring-2
        focus:ring-[var(--primary)]
        cursor-pointer
      "
    >
      {theme === "light" ? (
        <Moon
          size={16}
          className="w-4 h-4 sm:w-5 sm:h-5 text-primary transition-theme"
        />
      ) : (
        <Sun
          size={16}
          className="w-4 h-4 sm:w-5 sm:h-5 text-sun transition-theme"
        />
      )}
    </button>
  );
};

export default ThemeToggle;