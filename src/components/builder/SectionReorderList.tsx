import type { DragEvent } from "react";
import { Bars3BottomLeftIcon } from "@heroicons/react/24/outline";
import { ResumeSectionKey } from "../../types/resume";

const labels: Record<ResumeSectionKey, string> = {
  personalInfo: "Personal Info",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects"
};

interface SectionReorderListProps {
  sectionOrder: ResumeSectionKey[];
  onReorder: (sourceIndex: number, targetIndex: number) => void;
}

export const SectionReorderList = ({ sectionOrder, onReorder }: SectionReorderListProps) => {
  const handleDrop = (targetIndex: number, event: DragEvent<HTMLDivElement>) => {
    const sourceIndex = Number(event.dataTransfer.getData("text/plain"));
    if (!Number.isNaN(sourceIndex) && sourceIndex !== targetIndex) {
      onReorder(sourceIndex, targetIndex);
    }
  };

  return (
    <div className="space-y-2">
      {sectionOrder.map((section, index) => (
        <div
          key={section}
          draggable
          onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => handleDrop(index, event)}
          className="flex cursor-grab items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/80"
        >
          <Bars3BottomLeftIcon className="h-4 w-4 text-neon" />
          {labels[section]}
        </div>
      ))}
    </div>
  );
};

