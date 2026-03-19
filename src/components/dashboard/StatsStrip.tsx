import { DocumentTextIcon, EyeIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { GlassCard } from "../ui/GlassCard";

interface StatsStripProps {
  total: number;
  publicCount: number;
}

const items = [
  {
    label: "Templates",
    value: "3",
    icon: SparklesIcon
  }
];

export const StatsStrip = ({ total, publicCount }: StatsStripProps) => {
  const fullItems = [
    { label: "Resumes", value: String(total), icon: DocumentTextIcon },
    { label: "Public Links", value: String(publicCount), icon: EyeIcon },
    ...items
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {fullItems.map(({ label, value, icon: Icon }) => (
        <GlassCard key={label}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/50">{label}</p>
              <p className="mt-3 font-display text-3xl">{value}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
              <Icon className="h-6 w-6 text-neon" />
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
};

