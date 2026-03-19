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
  noir: "bg-[#0f1729] text-white border-white/10",
  minimal: "bg-white text-slate-900 border-slate-200",
  executive: "bg-[#fffaf2] text-slate-900 border-amber-200",
  pulse: "bg-[#101526] text-white border-fuchsia-500/20",
  zen: "bg-[#f3fbf8] text-slate-900 border-emerald-100"
};

export const ResumePreview = ({ resume }: { resume: Resume }) => (
  <div
    id="resume-preview"
    className={`min-h-[960px] rounded-[32px] border p-10 shadow-2xl ${templateClass[resume.template]} ${
      resume.template === "minimal" ? "" : "preview-paper"
    }`}
  >
    <header className="border-b border-slate-200/70 pb-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-slate-500">Portfolio Resume</p>
          <h1 className="mt-4 font-display text-5xl">{resume.personalInfo.fullName}</h1>
          <p className="mt-3 text-xl text-slate-600">{resume.personalInfo.role}</p>
        </div>
        <div className="space-y-2 text-sm text-slate-600">
          <p>{resume.personalInfo.email}</p>
          <p>{resume.personalInfo.phone}</p>
          <p>{resume.personalInfo.location}</p>
          <p>{resume.personalInfo.website}</p>
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-base leading-7 text-slate-700">{resume.personalInfo.summary}</p>
    </header>

    <div className="mt-8 space-y-8">
      {resume.sectionOrder.map((section) => (
        <section key={section}>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
            {sectionLabels[section]}
          </h2>

          {section === "experience" &&
            resume.experience.map((item) => (
              <div key={item.id} className="mb-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                    <p className="text-slate-600">
                      {item.company} • {item.location}
                    </p>
                  </div>
                  <p className="text-sm text-slate-500">
                    {item.startDate} - {item.current ? "Present" : item.endDate}
                  </p>
                </div>
                <p className="mt-2 text-slate-700">{item.summary}</p>
              </div>
            ))}

          {section === "education" &&
            resume.education.map((item) => (
              <div key={item.id} className="mb-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.school}</h3>
                    <p className="text-slate-600">
                      {item.degree} in {item.field}
                    </p>
                  </div>
                  <p className="text-sm text-slate-500">
                    {item.startDate} - {item.endDate}
                  </p>
                </div>
                <p className="mt-2 text-slate-700">{item.score}</p>
              </div>
            ))}

          {section === "skills" && (
            <div className="flex flex-wrap gap-3">
              {resume.skills.map((item) => (
                <span
                  key={item.id}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700"
                >
                  {item.name} · {item.level}
                </span>
              ))}
            </div>
          )}

          {section === "projects" &&
            resume.projects.map((item) => (
              <div key={item.id} className="mb-5 rounded-3xl border border-slate-200 bg-white/80 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                    <p className="mt-2 text-slate-700">{item.description}</p>
                  </div>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-electric"
                  >
                    Visit
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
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
