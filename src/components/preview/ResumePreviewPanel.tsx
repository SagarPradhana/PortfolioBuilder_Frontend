import { Resume, ResumeSectionKey } from "../../types/resume";

const sectionLabels: Record<ResumeSectionKey, string> = {
  personalInfo: "Profile",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects"
};

const templateClass: Record<Resume["template"], string> = {
  aurora: "border-[#9b87ff]/20 shadow-[0_20px_60px_rgba(124,77,255,0.18)]",
  noir: "border-white/10 shadow-[0_20px_60px_rgba(15,23,42,0.35)]",
  minimal: "border-slate-200 shadow-[0_20px_60px_rgba(148,163,184,0.18)]",
  executive: "border-amber-200 shadow-[0_20px_60px_rgba(180,83,9,0.12)]",
  pulse: "border-fuchsia-500/20 shadow-[0_20px_60px_rgba(217,70,239,0.14)]",
  zen: "border-emerald-100 shadow-[0_20px_60px_rgba(16,185,129,0.12)]"
};

const templateSurface: Record<Resume["template"], Record<Resume["themeMode"], string>> = {
  aurora: {
    dark: "bg-[radial-gradient(circle_at_top_left,rgba(124,77,255,0.32),transparent_28%),linear-gradient(160deg,#08101f,#101a35_55%,#06111d)]",
    light: "bg-[radial-gradient(circle_at_top_left,rgba(124,77,255,0.12),transparent_28%),linear-gradient(180deg,#ffffff,#f3f6ff)]"
  },
  noir: {
    dark: "bg-[linear-gradient(180deg,#0b1220,#111827)]",
    light: "bg-[linear-gradient(180deg,#ffffff,#f8fafc)]"
  },
  minimal: {
    dark: "bg-[linear-gradient(180deg,#111827,#1f2937)]",
    light: "bg-white"
  },
  executive: {
    dark: "bg-[linear-gradient(180deg,#1c1917,#292524)]",
    light: "bg-[linear-gradient(180deg,#fffaf2,#fffbeb)]"
  },
  pulse: {
    dark: "bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.24),transparent_25%),linear-gradient(160deg,#110f22,#17142f)]",
    light: "bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.08),transparent_25%),linear-gradient(180deg,#fff8fc,#f8f7ff)]"
  },
  zen: {
    dark: "bg-[linear-gradient(180deg,#0f1f1c,#172b27)]",
    light: "bg-[linear-gradient(180deg,#f4fbf8,#ffffff)]"
  }
};

const fontClass: Record<Resume["fontStyle"], string> = {
  modern: "font-sans",
  editorial: "font-serif",
  technical: "font-mono",
  classic: "[font-family:Georgia,serif]"
};

const textClass = (resume: Resume) => (resume.themeMode === "dark" ? "text-white/72" : "text-slate-700");
const headingClass = (resume: Resume) => (resume.themeMode === "dark" ? "text-white" : "text-slate-900");
const mutedClass = (resume: Resume) => (resume.themeMode === "dark" ? "text-white/45" : "text-slate-500");
const dividerClass = (resume: Resume) => (resume.themeMode === "dark" ? "border-white/10" : "border-slate-200/70");

export const ResumePreviewPanel = ({ resume }: { resume: Resume }) => (
  <div
    id="resume-preview"
    className={`min-h-[960px] rounded-[32px] border p-10 shadow-2xl ${templateClass[resume.template]} ${templateSurface[resume.template][resume.themeMode]} ${fontClass[resume.fontStyle]}`}
  >
    <header className={`border-b pb-8 ${dividerClass(resume)}`}>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className={`text-sm uppercase tracking-[0.4em] ${mutedClass(resume)}`}>Portfolio Resume</p>
          <h1
            className={`mt-4 text-5xl ${
              resume.fontStyle === "modern" ? "font-display" : "font-semibold"
            } ${headingClass(resume)}`}
          >
            {resume.personalInfo.fullName}
          </h1>
          <p className={`mt-3 text-xl ${textClass(resume)}`}>{resume.personalInfo.role}</p>
        </div>
        <div className={`space-y-2 text-sm ${textClass(resume)}`}>
          <p>{resume.personalInfo.email}</p>
          <p>{resume.personalInfo.phone}</p>
          <p>{resume.personalInfo.location}</p>
          <p>{resume.personalInfo.website}</p>
        </div>
      </div>
      <p className={`mt-6 max-w-3xl text-base leading-7 ${textClass(resume)}`}>{resume.personalInfo.summary}</p>
    </header>

    <div className="mt-8 space-y-8">
      {resume.sectionOrder.map((section) => (
        <section key={section}>
          <h2 className={`mb-4 text-sm font-semibold uppercase tracking-[0.35em] ${mutedClass(resume)}`}>
            {sectionLabels[section]}
          </h2>

          {section === "experience" &&
            resume.experience.map((item) => (
              <div key={item.id} className="mb-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className={`text-lg font-semibold ${headingClass(resume)}`}>{item.role}</h3>
                    <p className={textClass(resume)}>
                      {item.company} | {item.location}
                    </p>
                  </div>
                  <p className={`text-sm ${mutedClass(resume)}`}>
                    {item.startDate} - {item.current ? "Present" : item.endDate}
                  </p>
                </div>
                <p className={`mt-2 ${textClass(resume)}`}>{item.summary}</p>
              </div>
            ))}

          {section === "education" &&
            resume.education.map((item) => (
              <div key={item.id} className="mb-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className={`text-lg font-semibold ${headingClass(resume)}`}>{item.school}</h3>
                    <p className={textClass(resume)}>
                      {item.degree} in {item.field}
                    </p>
                  </div>
                  <p className={`text-sm ${mutedClass(resume)}`}>
                    {item.startDate} - {item.endDate}
                  </p>
                </div>
                <p className={`mt-2 ${textClass(resume)}`}>{item.score}</p>
              </div>
            ))}

          {section === "skills" && (
            <div className="flex flex-wrap gap-3">
              {resume.skills.map((item) => (
                <span
                  key={item.id}
                  className={`rounded-full border px-4 py-2 text-sm ${
                    resume.themeMode === "dark"
                      ? "border-white/15 bg-white/8 text-white"
                      : "border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {item.name} - {item.level}
                </span>
              ))}
            </div>
          )}

          {section === "projects" &&
            resume.projects.map((item) => (
              <div
                key={item.id}
                className={`mb-5 rounded-3xl border p-5 ${
                  resume.themeMode === "dark" ? "border-white/10 bg-white/5" : "border-slate-200 bg-white/80"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className={`text-lg font-semibold ${headingClass(resume)}`}>{item.name}</h3>
                    <p className={`mt-2 ${textClass(resume)}`}>{item.description}</p>
                  </div>
                  <a href={item.link} target="_blank" rel="noreferrer" className="text-sm font-medium text-electric">
                    Visit
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-3 py-1 text-xs ${
                        resume.themeMode === "dark" ? "bg-white/8 text-white/70" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </section>
      ))}
    </div>
  </div>
);

