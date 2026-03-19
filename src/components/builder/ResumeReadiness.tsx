import { CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { getResumeInsights } from "../../lib/resumeInsights";
import { Resume } from "../../types/resume";

export const ResumeReadiness = ({ resume }: { resume: Resume }) => {
  const insights = getResumeInsights(resume);

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-white/50">Readiness score</p>
          <p className="mt-2 font-display text-4xl">{insights.score}%</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-right">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Checklist</p>
          <p className="mt-2 text-sm text-white/75">
            {insights.completed}/{insights.total} complete
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {insights.items.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
          >
            {item.passed ? (
              <CheckCircleIcon className="h-5 w-5 text-neon" />
            ) : (
              <ExclamationCircleIcon className="h-5 w-5 text-amber-300" />
            )}
            <span className={item.passed ? "text-white/80" : "text-white/60"}>{item.label}</span>
          </div>
        ))}
      </div>

      {insights.suggestions.length > 0 && (
        <div className="rounded-[24px] border border-amber-300/20 bg-amber-300/10 p-4">
          <p className="text-sm font-semibold text-amber-100">Quick improvements</p>
          <div className="mt-3 space-y-2 text-sm text-amber-50/85">
            {insights.suggestions.map((suggestion) => (
              <p key={suggestion}>{suggestion}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
