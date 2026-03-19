import {
  ArrowTopRightOnSquareIcon,
  DocumentDuplicateIcon,
  PencilSquareIcon,
  TrashIcon
} from "@heroicons/react/24/outline";
import { formatDistanceToNow } from "./time";
import { GlassCard } from "../ui/GlassCard";
import { GlowButton } from "../ui/GlowButton";
import { Resume } from "../../types/resume";

interface ResumeCardProps {
  resume: Resume;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onShare: (id: string) => void;
}

export const ResumeCard = ({
  resume,
  onEdit,
  onDelete,
  onDuplicate,
  onShare
}: ResumeCardProps) => (
  <GlassCard className="h-full">
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="mb-3 inline-flex rounded-full border border-neon/30 bg-neon/10 px-3 py-1 text-xs text-neon">
          {resume.template}
        </div>
        <h3 className="font-display text-xl">{resume.title}</h3>
        <p className="mt-2 text-sm text-white/55">
          Updated {formatDistanceToNow(resume.updatedAt)} ago
        </p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-xs text-white/70">
        {resume.isPublic ? "Public" : "Private"}
      </div>
    </div>

    <div className="mt-6 flex flex-wrap gap-3">
      <GlowButton variant="secondary" onClick={() => onEdit(resume._id)}>
        <PencilSquareIcon className="h-4 w-4" />
        Edit
      </GlowButton>
      <GlowButton variant="secondary" onClick={() => onDuplicate(resume._id)}>
        <DocumentDuplicateIcon className="h-4 w-4" />
        Duplicate
      </GlowButton>
      <GlowButton variant="secondary" onClick={() => onShare(resume._id)}>
        <ArrowTopRightOnSquareIcon className="h-4 w-4" />
        Share
      </GlowButton>
      <GlowButton variant="ghost" onClick={() => onDelete(resume._id)}>
        <TrashIcon className="h-4 w-4" />
        Delete
      </GlowButton>
    </div>
  </GlassCard>
);

