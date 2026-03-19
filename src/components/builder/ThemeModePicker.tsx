import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { Resume } from "../../types/resume";
import { cn } from "../../lib/cn";

const options: Array<{ value: Resume["themeMode"]; label: string; icon: typeof SunIcon }> = [
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "light", label: "Light", icon: SunIcon }
];

interface ThemeModePickerProps {
  value: Resume["themeMode"];
  onChange: (value: Resume["themeMode"]) => void;
}

export const ThemeModePicker = ({ value, onChange }: ThemeModePickerProps) => (
  <div className="grid grid-cols-2 gap-3">
    {options.map(({ value: optionValue, label, icon: Icon }) => (
      <button
        key={optionValue}
        type="button"
        onClick={() => onChange(optionValue)}
        className={cn(
          "flex items-center gap-3 rounded-2xl border px-4 py-3 transition",
          value === optionValue
            ? "border-neon/40 bg-neon/10 text-white shadow-glow"
            : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
        )}
      >
        <Icon className="h-5 w-5" />
        {label}
      </button>
    ))}
  </div>
);

