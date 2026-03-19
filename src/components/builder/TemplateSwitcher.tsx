import { Resume } from "../../types/resume";
import { cn } from "../../lib/cn";

const templates: Array<{
  value: Resume["template"];
  label: string;
  description: string;
  accent: string;
}> = [
  { value: "aurora", label: "Aurora", description: "Gradient-led premium profile", accent: "from-electric to-neon" },
  { value: "noir", label: "Noir", description: "High-contrast luxury layout", accent: "from-slate-700 to-slate-950" },
  { value: "minimal", label: "Minimal", description: "Clean editorial whitespace", accent: "from-slate-200 to-white" },
  { value: "executive", label: "Executive", description: "Structured leadership format", accent: "from-amber-300 to-orange-500" },
  { value: "pulse", label: "Pulse", description: "Bold product-focused energy", accent: "from-blush to-electric" },
  { value: "zen", label: "Zen", description: "Soft muted portfolio rhythm", accent: "from-emerald-200 to-cyan-300" }
];

interface TemplateSwitcherProps {
  template: Resume["template"];
  onChange: (value: Resume["template"]) => void;
}

export const TemplateSwitcher = ({ template, onChange }: TemplateSwitcherProps) => (
  <div className="grid gap-3 md:grid-cols-2">
    {templates.map((item) => (
      <button
        key={item.value}
        type="button"
        onClick={() => onChange(item.value)}
        className={cn(
          "rounded-[24px] border p-4 text-left transition",
          template === item.value
            ? "border-neon/40 bg-white/10 shadow-glow"
            : "border-white/10 bg-white/5 hover:bg-white/10"
        )}
      >
        <div className={cn("h-20 rounded-2xl bg-gradient-to-br", item.accent)} />
        <p className="mt-4 font-semibold text-white">{item.label}</p>
        <p className="mt-1 text-sm text-white/55">{item.description}</p>
      </button>
    ))}
  </div>
);
