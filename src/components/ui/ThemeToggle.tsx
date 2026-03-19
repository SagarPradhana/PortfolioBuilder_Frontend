import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useThemeStore } from "../../store/themeStore";

export const ThemeToggle = () => {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-chip flex items-center gap-2 rounded-full border px-3 py-2 text-xs backdrop-blur-xl"
    >
      {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
};
