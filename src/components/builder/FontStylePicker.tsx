import { Resume } from "../../types/resume";
import { cn } from "../../lib/cn";

const fontOptions: Array<{
  value: Resume["fontStyle"];
  label: string;
  preview: string;
  className: string;
}> = [
  {
    value: "modern",
    label: "Modern",
    preview: "Sleek interface systems",
    className: "font-sans"
  },
  {
    value: "editorial",
    label: "Editorial",
    preview: "Expressive narrative tone",
    className: "font-serif"
  },
  {
    value: "technical",
    label: "Technical",
    preview: "Precise product thinking",
    className: "font-mono"
  },
  {
    value: "classic",
    label: "Classic",
    preview: "Balanced executive polish",
    className: "[font-family:Georgia,serif]"
  }
];

interface FontStylePickerProps {
  value: Resume["fontStyle"];
  onChange: (value: Resume["fontStyle"]) => void;
}

export const FontStylePicker = ({ value, onChange }: FontStylePickerProps) => (
  <div className="grid gap-3 md:grid-cols-2">
    {fontOptions.map((option) => (
      <button
        key={option.value}
        type="button"
        onClick={() => onChange(option.value)}
        className={cn(
          "rounded-[24px] border px-4 py-4 text-left transition",
          value === option.value
            ? "border-neon/40 bg-neon/10 shadow-glow"
            : "border-white/10 bg-white/5 hover:bg-white/10"
        )}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">{option.label}</p>
        <p className={cn("mt-3 text-lg text-white", option.className)}>{option.preview}</p>
      </button>
    ))}
  </div>
);

