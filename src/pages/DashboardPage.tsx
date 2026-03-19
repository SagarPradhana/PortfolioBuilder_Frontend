import { PlusIcon } from "@heroicons/react/24/outline";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ResumeCard } from "../components/dashboard/ResumeCard";
import { StatsStrip } from "../components/dashboard/StatsStrip";
import { GlassCard } from "../components/ui/GlassCard";
import { GlowButton } from "../components/ui/GlowButton";
import { useResumeStore } from "../store/resumeStore";

export const DashboardPage = () => {
  const navigate = useNavigate();
  const resumes = useResumeStore((state) => state.resumes);
  const fetchAll = useResumeStore((state) => state.fetchAll);
  const createNew = useResumeStore((state) => state.createNew);
  const deleteResume = useResumeStore((state) => state.deleteResume);
  const duplicateResume = useResumeStore((state) => state.duplicateResume);
  const publishResume = useResumeStore((state) => state.publishResume);
  const shareUrl = useResumeStore((state) => state.shareUrl);

  useEffect(() => {
    void fetchAll();
  }, [fetchAll]);

  const handleCreate = async () => {
    const resume = await createNew();
    navigate(`/app/builder/${resume._id}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-white/40">Dashboard</p>
          <h1 className="mt-3 font-display text-4xl">Your premium resume workspace</h1>
          <p className="mt-3 max-w-2xl text-white/60">
            Manage saved versions, duplicate experiments, and publish public portfolio links when a profile is ready.
          </p>
        </div>
        <GlowButton onClick={handleCreate}>
          <PlusIcon className="h-4 w-4" />
          New Resume
        </GlowButton>
      </div>

      <StatsStrip total={resumes.length} publicCount={resumes.filter((resume) => resume.isPublic).length} />

      {shareUrl && (
        <GlassCard className="border-neon/20">
          <p className="text-sm text-white/60">Shareable portfolio link</p>
          <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-neon">{shareUrl}</p>
            <GlowButton type="button" variant="secondary" onClick={() => navigator.clipboard.writeText(shareUrl)}>
              Copy link
            </GlowButton>
          </div>
        </GlassCard>
      )}

      <div className="grid gap-5 xl:grid-cols-2">
        {resumes.map((resume) => (
          <ResumeCard
            key={resume._id}
            resume={resume}
            onEdit={(currentId) => navigate(`/app/builder/${currentId}`)}
            onDelete={(currentId) => void deleteResume(currentId)}
            onDuplicate={(currentId) => void duplicateResume(currentId)}
            onShare={(currentId) => void publishResume(currentId)}
          />
        ))}
      </div>
    </div>
  );
};
