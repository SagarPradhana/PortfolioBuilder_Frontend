import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GlassCard } from "../components/ui/GlassCard";
import { GlowButton } from "../components/ui/GlowButton";
import { useTilt } from "../hooks/useTilt";

export const LandingPage = () => {
  const { ref, handleMouseLeave, handleMouseMove } = useTilt();

  return (
    <div className="theme-app min-h-screen text-white">
      <div className="mesh-background mx-auto min-h-screen max-w-[1500px] px-4 py-6 md:px-8">
        <header className="theme-panel flex items-center justify-between rounded-full border px-5 py-4 backdrop-blur-xl">
          <div className="font-display text-xl">Resume Studio</div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="theme-muted text-sm transition hover:text-inherit">
              Log in
            </Link>
            <Link to="/signup">
              <GlowButton>Start building</GlowButton>
            </Link>
          </div>
        </header>

        <section className="grid min-h-[82vh] items-center gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-6 inline-flex rounded-full border border-neon/25 bg-neon/10 px-4 py-2 text-sm text-neon">
                Modern resume SaaS for creators and operators
              </div>
              <h1 className="max-w-4xl font-display text-5xl leading-none md:text-7xl">
                Build a striking resume and portfolio in one polished workflow.
              </h1>
              <p className="theme-muted mt-6 max-w-2xl text-lg leading-8">
                Edit with live preview, export elegant PDFs, publish shareable portfolio pages, and manage every version from a motion-rich dashboard.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/signup">
                  <GlowButton className="min-w-[180px]">
                    Launch builder
                    <ArrowRightIcon className="h-4 w-4" />
                  </GlowButton>
                </Link>
                <a href="#features">
                  <GlowButton variant="secondary">Explore features</GlowButton>
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="transition-transform duration-200"
          >
            <GlassCard className="p-0">
              <div className="grid gap-5 p-5">
                <div className="grid gap-5 md:grid-cols-[0.35fr_0.65fr]">
                  <div className="rounded-[28px] border border-white/10 bg-black/25 p-5">
                    <p className="theme-muted text-xs uppercase tracking-[0.35em]">Navigation</p>
                    <div className="mt-5 space-y-3">
                      {["Dashboard", "Resume Builder", "Templates", "Portfolio"].map((item) => (
                        <div key={item} className="theme-chip rounded-2xl border px-4 py-3 text-sm">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/12 to-white/5 p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="theme-muted text-xs uppercase tracking-[0.35em]">Live preview</p>
                        <p className="mt-2 font-display text-2xl">Aurora Template</p>
                      </div>
                      <div className="rounded-full bg-neon/15 px-3 py-1 text-xs text-neon">Auto-save on</div>
                    </div>
                    <div className="space-y-4 rounded-[24px] border border-white/10 bg-slate-950/50 p-5">
                      <div className="h-6 w-32 rounded-full bg-gradient-to-r from-electric to-neon" />
                      <div className="grid gap-3 md:grid-cols-2">
                        <div className="h-24 rounded-3xl bg-white/10" />
                        <div className="h-24 rounded-3xl bg-white/5" />
                      </div>
                      <div className="h-52 rounded-[28px] bg-white/10" />
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </section>

        <section id="features" className="grid gap-5 pb-20 md:grid-cols-3">
          {[
            "Real-time split preview with elegant templates.",
            "Drag and reorder sections to shape your narrative.",
            "Publish public portfolio links from the same source of truth."
          ].map((item) => (
            <GlassCard key={item}>
              <p className="theme-muted text-lg leading-8">{item}</p>
            </GlassCard>
          ))}
        </section>
      </div>
    </div>
  );
};
