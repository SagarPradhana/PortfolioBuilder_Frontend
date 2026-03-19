import {
  ArrowDownTrayIcon,
  GlobeAltIcon,
  SparklesIcon,
  SwatchIcon
} from "@heroicons/react/24/outline";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CollectionEditor } from "../components/builder/CollectionEditor";
import { FontStylePicker } from "../components/builder/FontStylePicker";
import { PersonalInfoForm } from "../components/builder/PersonalInfoForm";
import { ResumeReadiness } from "../components/builder/ResumeReadiness";
import { SectionReorderList } from "../components/builder/SectionReorderList";
import { TemplateSwitcher } from "../components/builder/TemplateSwitcher";
import { ThemeModePicker } from "../components/builder/ThemeModePicker";
import { ResumePreviewPanel } from "../components/preview/ResumePreviewPanel";
import { GlassCard } from "../components/ui/GlassCard";
import { GlowButton } from "../components/ui/GlowButton";
import { Input } from "../components/ui/Input";
import { useAutoSave } from "../hooks/useAutoSave";
import { useResumeStore } from "../store/resumeStore";

const createId = () => Math.random().toString(36).slice(2, 10);

type EditableProject = {
  id: string;
  name: string;
  description: string;
  link: string;
  stack: string;
};

export const BuilderPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentResume = useResumeStore((state) => state.currentResume);
  const saving = useResumeStore((state) => state.saving);
  const createNew = useResumeStore((state) => state.createNew);
  const selectResume = useResumeStore((state) => state.selectResume);
  const patchResume = useResumeStore((state) => state.patchResume);
  const reorderSections = useResumeStore((state) => state.reorderSections);
  const publishResume = useResumeStore((state) => state.publishResume);
  const shareUrl = useResumeStore((state) => state.shareUrl);
  useAutoSave();

  useEffect(() => {
    const load = async () => {
      if (id) {
        await selectResume(id);
        return;
      }

      const resume = await createNew();
      navigate(`/app/builder/${resume._id}`, { replace: true });
    };

    void load();
  }, [createNew, id, navigate, selectResume]);

  const handlePdfExport = async () => {
    const element = document.getElementById("resume-preview");
    if (!element || !currentResume) {
      return;
    }

    const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
      import("html2canvas"),
      import("jspdf")
    ]);

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: normalizedResume.themeMode === "dark" ? "#0b1220" : "#ffffff"
    });
    const image = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 8;
    const printableWidth = pageWidth - margin * 2;
    const printableHeight = pageHeight - margin * 2;
    const scaledHeight = (canvas.height * printableWidth) / canvas.width;
    let remainingHeight = scaledHeight;
    let offsetY = 0;

    pdf.addImage(image, "PNG", margin, margin, printableWidth, scaledHeight, undefined, "FAST");
    remainingHeight -= printableHeight;

    while (remainingHeight > 0) {
      offsetY = remainingHeight - scaledHeight;
      pdf.addPage();
      pdf.addImage(image, "PNG", margin, offsetY + margin, printableWidth, scaledHeight, undefined, "FAST");
      remainingHeight -= printableHeight;
    }

    pdf.save(`${currentResume.title.replace(/\s+/g, "-").toLowerCase()}.pdf`);
  };

  if (!currentResume) {
    return <div className="grid min-h-[70vh] place-items-center text-white/70">Loading builder...</div>;
  }

  const normalizedResume = {
    ...currentResume,
    themeMode: currentResume.themeMode ?? "dark",
    fontStyle: currentResume.fontStyle ?? "modern"
  };

  const projectItems: EditableProject[] = normalizedResume.projects.map((project) => ({
    ...project,
    stack: project.stack.join(", ")
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-white/40">Builder</p>
          <div className="mt-3 max-w-xl">
            <Input
              value={currentResume.title}
              onChange={(event) => patchResume({ title: event.target.value })}
              className="font-display text-3xl"
            />
          </div>
          <p className="mt-3 text-white/60">
            Auto-save is active. Changes sync to the backend while the preview updates live.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <GlowButton type="button" variant="secondary" onClick={() => void publishResume(currentResume._id)}>
            <GlobeAltIcon className="h-4 w-4" />
            Publish
          </GlowButton>
          <GlowButton
            type="button"
            variant="secondary"
            onClick={() => patchResume({ template: "aurora", themeMode: "dark", fontStyle: "modern" })}
          >
            <SparklesIcon className="h-4 w-4" />
            Reset Style
          </GlowButton>
          <GlowButton type="button" onClick={() => void handlePdfExport()}>
            <ArrowDownTrayIcon className="h-4 w-4" />
            Export PDF
          </GlowButton>
        </div>
      </div>

      {shareUrl && (
        <GlassCard className="border-neon/20">
          <p className="text-sm text-white/60">Public portfolio link</p>
          <p className="mt-2 break-all text-neon">{shareUrl}</p>
        </GlassCard>
      )}

      <div className="grid gap-6 2xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/50">Status</p>
                <p className="mt-2 text-lg">{saving ? "Saving..." : "All changes synced"}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                <SwatchIcon className="h-6 w-6 text-neon" />
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/40">Resume Coach</p>
            <ResumeReadiness resume={normalizedResume} />
          </GlassCard>

          <GlassCard>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Templates</p>
            <div className="mt-4">
              <TemplateSwitcher
                template={currentResume.template}
                onChange={(template) => patchResume({ template })}
              />
            </div>
          </GlassCard>

          <GlassCard>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Font Style</p>
            <div className="mt-4">
              <FontStylePicker
                value={normalizedResume.fontStyle}
                onChange={(fontStyle) => patchResume({ fontStyle })}
              />
            </div>
          </GlassCard>

          <GlassCard>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Resume Theme</p>
            <div className="mt-4">
              <ThemeModePicker
                value={normalizedResume.themeMode}
                onChange={(themeMode) => patchResume({ themeMode })}
              />
            </div>
          </GlassCard>

          <GlassCard>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Section Order</p>
            <div className="mt-4">
              <SectionReorderList sectionOrder={currentResume.sectionOrder} onReorder={reorderSections} />
            </div>
          </GlassCard>

          <GlassCard>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/40">Personal Info</p>
            <PersonalInfoForm
              value={normalizedResume.personalInfo}
              onChange={(personalInfo) => patchResume({ personalInfo })}
            />
          </GlassCard>

          <GlassCard>
            <CollectionEditor
              title="Experience"
              items={normalizedResume.experience}
              createItem={() => ({
                id: createId(),
                role: "",
                company: "",
                location: "",
                startDate: "",
                endDate: "",
                current: false,
                summary: ""
              })}
              fields={[
                { key: "role", label: "Role" },
                { key: "company", label: "Company" },
                { key: "location", label: "Location" },
                { key: "startDate", label: "Start date" },
                { key: "endDate", label: "End date" },
                { key: "summary", label: "Summary", type: "textarea" }
              ]}
              onChange={(experience) => patchResume({ experience })}
            />
          </GlassCard>

          <GlassCard>
            <CollectionEditor
              title="Education"
              items={normalizedResume.education}
              createItem={() => ({
                id: createId(),
                school: "",
                degree: "",
                field: "",
                startDate: "",
                endDate: "",
                score: "",
                summary: ""
              })}
              fields={[
                { key: "school", label: "School" },
                { key: "degree", label: "Degree" },
                { key: "field", label: "Field" },
                { key: "startDate", label: "Start date" },
                { key: "endDate", label: "End date" },
                { key: "score", label: "Score" },
                { key: "summary", label: "Summary", type: "textarea" }
              ]}
              onChange={(education) => patchResume({ education })}
            />
          </GlassCard>

          <GlassCard>
            <CollectionEditor
              title="Skills"
              items={normalizedResume.skills}
              createItem={() => ({
                id: createId(),
                name: "",
                level: ""
              })}
              fields={[
                { key: "name", label: "Skill" },
                { key: "level", label: "Level" }
              ]}
              onChange={(skills) => patchResume({ skills })}
            />
          </GlassCard>

          <GlassCard>
            <CollectionEditor
              title="Projects"
              items={projectItems}
              createItem={() => ({
                id: createId(),
                name: "",
                description: "",
                link: "",
                stack: ""
              })}
              fields={[
                { key: "name", label: "Project" },
                { key: "link", label: "Link" },
                { key: "stack", label: "Stack (comma separated)" },
                { key: "description", label: "Description", type: "textarea" }
              ]}
              onChange={(projects) =>
                patchResume({
                  projects: projects.map((project) => ({
                    ...project,
                    stack: project.stack
                      .split(",")
                      .map((value) => value.trim())
                      .filter(Boolean)
                  }))
                })
              }
            />
          </GlassCard>
        </div>

        <div className="xl:sticky xl:top-6 xl:h-fit">
          <GlassCard className="bg-white/5 p-4">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/40">Live Preview</p>
            <div className="max-h-[calc(100vh-8rem)] overflow-auto rounded-[28px] bg-white/10 p-4">
              <ResumePreviewPanel resume={normalizedResume} />
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
