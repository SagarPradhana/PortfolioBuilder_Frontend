import {
  ArrowLeftOnRectangleIcon,
  HomeIcon,
  RectangleStackIcon,
  SparklesIcon
} from "@heroicons/react/24/outline";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { cn } from "../lib/cn";
import { useAuthStore } from "../store/authStore";
import { useThemeStore } from "../store/themeStore";

const navItems = [
  { label: "Dashboard", path: "/app/dashboard", icon: HomeIcon },
  { label: "Builder", path: "/app/builder", icon: RectangleStackIcon },
  { label: "Showcase", path: "/portfolio/demo", icon: SparklesIcon }
];

export const AppShell = () => {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const theme = useThemeStore((state) => state.theme);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className={cn("theme-app min-h-screen", theme === "light" && "text-slate-900")}>
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-4 md:px-6">
        <aside className="theme-panel hidden w-72 shrink-0 flex-col rounded-[32px] border p-5 shadow-float backdrop-blur-2xl lg:flex">
          <div className="mb-10">
            <div className="theme-chip mb-4 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_18px_rgba(98,246,255,0.9)]" />
              Premium Builder
            </div>
            <h1 className="font-display text-2xl">Resume Studio</h1>
            <p className="theme-muted mt-2 text-sm">Live editing, elegant templates, public portfolio links.</p>
          </div>

          <nav className="space-y-2">
            {navItems.map(({ icon: Icon, label, path }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                    isActive ? "bg-white/12 shadow-glow" : "theme-muted hover:bg-white/8 hover:text-inherit"
                  )
                }
              >
                <Icon className="h-5 w-5" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <div className="theme-card rounded-3xl border p-4">
              <p className="theme-muted text-xs uppercase tracking-[0.3em]">Signed in</p>
              <p className="mt-3 font-medium">{user?.name}</p>
              <p className="theme-muted text-sm">{user?.email}</p>
            </div>
            <div className="flex items-center justify-between">
              <ThemeToggle />
              <button
                type="button"
                onClick={handleLogout}
                className="theme-chip inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs"
              >
                <ArrowLeftOnRectangleIcon className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="theme-panel min-h-[calc(100vh-2rem)] rounded-[32px] border p-4 shadow-float backdrop-blur-2xl md:p-6"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
