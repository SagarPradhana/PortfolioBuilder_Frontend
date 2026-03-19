import {
  ArrowTopRightOnSquareIcon,
  BriefcaseIcon,
  EnvelopeIcon,
  LinkIcon,
  MapPinIcon,
  PhoneIcon
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchPublicResume } from "../services/resume";
import { Resume } from "../types/resume";

const demoResume = (): Resume => ({
  personalInfo: {
    fullName: "Astra Rivera",
    role: "Creative Technologist",
    summary:
      "Blending product thinking, motion systems, and frontend craft into portfolio experiences that feel high-end and convert clearly. I build interfaces that communicate value fast and still reward deeper exploration.",
    email: "astra@studio.dev",
    phone: "+1 (555) 010-2200",
    location: "New York, NY",
    website: "https://studio.dev",
    linkedin: "https://linkedin.com/in/astra-rivera",
    github: "https://github.com/astra-rivera"
  },
  projects: [
    {
      id: "demo-project-1",
      name: "Glassboard OS",
      description:
        "A premium collaboration layer for teams with ambient depth, modular canvases, and high-clarity workstreams.",
      link: "https://example.com",
      stack: ["React", "Node.js", "Framer Motion", "TypeScript"]
    },
    {
      id: "demo-project-2",
      name: "Signal Commerce",
      description:
        "Reframed a product suite around measurable conversion flows, live reporting, and a luxury B2B storytelling system.",
      link: "https://example.com",
      stack: ["Vite", "Tailwind", "Express", "Analytics"]
    }
  ],
  skills: [
    { id: "skill-1", name: "Creative Direction", level: "Expert" },
    { id: "skill-2", name: "Frontend Systems", level: "Advanced" },
    { id: "skill-3", name: "Motion Design", level: "Advanced" },
    { id: "skill-4", name: "Brand Storytelling", level: "Expert" }
  ],
  experience: [
    {
      id: "exp-1",
      role: "Creative Technologist",
      company: "Northstar Studio",
      location: "New York",
      startDate: "2022",
      endDate: "Present",
      current: true,
      summary:
        "Built immersive product narratives and conversion-focused launch experiences for modern software brands."
    },
    {
      id: "exp-2",
      role: "Senior Product Designer",
      company: "Luma Systems",
      location: "Remote",
      startDate: "2020",
      endDate: "2022",
      current: false,
      summary:
        "Led UX systems across growth surfaces, dashboards, and onboarding flows with measurable retention impact."
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "Parsons School of Design",
      degree: "BFA",
      field: "Communication Design",
      startDate: "2015",
      endDate: "2019",
      score: "Honors",
      summary: "Focused on digital interaction, editorial systems, and visual storytelling."
    }
  ],
  _id: "demo",
  title: "Demo Portfolio",
  template: "aurora",
  themeMode: "dark",
  fontStyle: "modern",
  isPublic: true,
  sectionOrder: ["personalInfo", "experience", "education", "skills", "projects"],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

const levelWidth: Record<string, string> = {
  Expert: "w-full",
  Advanced: "w-4/5",
  Intermediate: "w-3/5",
  Beginner: "w-2/5"
};

export const PortfolioPage = () => {
  const { slug = "" } = useParams();
  const [resume, setResume] = useState<Resume | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (slug === "demo") {
      return;
    }

    void fetchPublicResume(slug).then(setResume);
  }, [slug]);

  const display = useMemo(
    () =>
      ({
        ...(resume ?? demoResume()),
        themeMode: resume?.themeMode ?? "dark",
        fontStyle: resume?.fontStyle ?? "modern"
      }) as Resume,
    [resume]
  );

  if (!resume && slug !== "demo") {
    return <div className="theme-app grid min-h-screen place-items-center text-white">Loading portfolio...</div>;
  }

  const contactCards = [
    {
      label: "Email",
      value: display.personalInfo.email,
      icon: EnvelopeIcon,
      action: () => navigator.clipboard.writeText(display.personalInfo.email).then(() => setCopied("Email copied"))
    },
    {
      label: "Phone",
      value: display.personalInfo.phone,
      icon: PhoneIcon,
      action: () => navigator.clipboard.writeText(display.personalInfo.phone).then(() => setCopied("Phone copied"))
    },
    {
      label: "Location",
      value: display.personalInfo.location,
      icon: MapPinIcon
    }
  ];

  const proofStats = [
    { label: "Projects", value: String(display.projects.length).padStart(2, "0") },
    { label: "Core Skills", value: String(display.skills.length).padStart(2, "0") },
    { label: "Experience Roles", value: String(display.experience.length).padStart(2, "0") }
  ];

  return (
    <div className="theme-app min-h-screen px-4 py-6 text-white md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-7xl space-y-6"
      >
        <section className="theme-panel overflow-hidden rounded-[40px] border p-8 shadow-float backdrop-blur-2xl md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-neon/20 bg-neon/10 px-4 py-2 text-sm text-neon">
                <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_14px_rgba(98,246,255,0.8)]" />
                Public Showcase
              </div>
              <h1 className="max-w-4xl font-display text-5xl leading-none md:text-7xl">
                {display.personalInfo.fullName}
              </h1>
              <p className="mt-4 text-2xl text-white/75">{display.personalInfo.role}</p>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-white/65">{display.personalInfo.summary}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {display.personalInfo.website && (
                  <a
                    href={display.personalInfo.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-5 py-3 text-sm text-white/85"
                  >
                    <LinkIcon className="h-4 w-4" />
                    Website
                  </a>
                )}
                {display.personalInfo.linkedin && (
                  <a
                    href={display.personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-5 py-3 text-sm text-white/85"
                  >
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
                {display.personalInfo.github && (
                  <a
                    href={display.personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-5 py-3 text-sm text-white/85"
                  >
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {contactCards.map(({ label, value, icon: Icon, action }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={action}
                    className="rounded-[28px] border border-white/10 bg-black/20 p-5 text-left transition hover:bg-white/8"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/40">{label}</p>
                        <p className="mt-3 text-base text-white/85">{value}</p>
                      </div>
                      <Icon className="h-5 w-5 text-neon" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/12 to-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">At a glance</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {proofStats.map((item) => (
                    <div key={item.label} className="rounded-3xl border border-white/10 bg-black/20 p-4">
                      <p className="font-display text-3xl">{item.value}</p>
                      <p className="mt-2 text-sm text-white/55">{item.label}</p>
                    </div>
                  ))}
                </div>
                {copied && <p className="mt-4 text-sm text-neon">{copied}</p>}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="theme-panel rounded-[36px] border p-6 shadow-float backdrop-blur-2xl md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-white/40">Featured Work</p>
                  <h2 className="mt-3 font-display text-3xl">Projects with clear story and stack</h2>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/8 p-3">
                  <BriefcaseIcon className="h-6 w-6 text-neon" />
                </div>
              </div>

              <div className="grid gap-4">
                {display.projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="rounded-[28px] border border-white/10 bg-black/20 p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/35">Project {index + 1}</p>
                        <h3 className="mt-3 text-2xl font-semibold">{project.name}</h3>
                        <p className="mt-3 max-w-2xl text-white/65">{project.description}</p>
                      </div>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-white/10 bg-white/8 p-3 text-neon"
                        >
                          <ArrowTopRightOnSquareIcon className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span key={item} className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs">
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="theme-panel rounded-[36px] border p-6 shadow-float backdrop-blur-2xl md:p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-white/40">Experience</p>
              <h2 className="mt-3 font-display text-3xl">Career timeline</h2>
              <div className="mt-8 space-y-6">
                {display.experience.map((item) => (
                  <div key={item.id} className="relative pl-8">
                    <div className="absolute left-0 top-1 h-full w-px bg-white/10" />
                    <div className="absolute left-[-4px] top-1 h-3 w-3 rounded-full bg-neon" />
                    <div className="rounded-[28px] border border-white/10 bg-black/20 p-5">
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-xl font-semibold">{item.role}</h3>
                          <p className="mt-1 text-white/60">
                            {item.company} | {item.location}
                          </p>
                        </div>
                        <p className="text-sm text-white/45">
                          {item.startDate} - {item.current ? "Present" : item.endDate}
                        </p>
                      </div>
                      <p className="mt-3 text-white/65">{item.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="theme-panel rounded-[36px] border p-6 shadow-float backdrop-blur-2xl md:p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-white/40">Skills Matrix</p>
              <h2 className="mt-3 font-display text-3xl">Core capabilities</h2>
              <div className="mt-8 space-y-5">
                {display.skills.map((skill) => (
                  <div key={skill.id}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <p className="text-sm text-white/85">{skill.name}</p>
                      <p className="text-xs uppercase tracking-[0.25em] text-white/40">{skill.level}</p>
                    </div>
                    <div className="h-2 rounded-full bg-white/8">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r from-electric via-blush to-neon ${
                          levelWidth[skill.level] ?? "w-3/5"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="theme-panel rounded-[36px] border p-6 shadow-float backdrop-blur-2xl md:p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-white/40">Education</p>
              <h2 className="mt-3 font-display text-3xl">Background</h2>
              <div className="mt-8 space-y-4">
                {display.education.length > 0 ? (
                  display.education.map((item) => (
                    <div key={item.id} className="rounded-[28px] border border-white/10 bg-black/20 p-5">
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-xl font-semibold">{item.school}</h3>
                          <p className="mt-1 text-white/60">
                            {item.degree} in {item.field}
                          </p>
                        </div>
                        <p className="text-sm text-white/45">
                          {item.startDate} - {item.endDate}
                        </p>
                      </div>
                      <p className="mt-3 text-white/65">{item.summary || item.score}</p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[28px] border border-white/10 bg-black/20 p-5 text-white/60">
                    No education details were added to this showcase yet.
                  </div>
                )}
              </div>
            </div>

            <div className="theme-panel rounded-[36px] border p-6 shadow-float backdrop-blur-2xl md:p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-white/40">Contact</p>
              <h2 className="mt-3 font-display text-3xl">Reach out</h2>
              <div className="mt-8 space-y-3 text-white/75">
                <p>{display.personalInfo.email}</p>
                <p>{display.personalInfo.phone}</p>
                <p>{display.personalInfo.location}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard.writeText(display.personalInfo.email).then(() => setCopied("Email copied"))
                  }
                  className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-sm"
                >
                  Copy email
                </button>
                {display.personalInfo.website && (
                  <a
                    href={display.personalInfo.website}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-sm"
                  >
                    Open website
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};
