"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiBookOpen, FiChevronDown, FiGrid, FiLayers, FiMoon, FiSun, FiZap } from "react-icons/fi";
import { useProgress } from "@/context/ProgressContext";

const navigation = [
  { href: "/", label: "Overview", icon: FiGrid },
  { href: "/study", label: "Study library", icon: FiBookOpen },
  { href: "/interview", label: "Interview mode", icon: FiZap },
];

export default function AppShell({ children }) {
  const pathname = usePathname();
  const { state, toggleTheme } = useProgress();

  return (
    <div className="app-shell flex ">
      <aside className="sidebar hidden min-h-screen flex-col border-r px-5 py-7 md:flex fixed" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <Link href="/" className="mb-12 flex items-center gap-3 px-2 no-underline" aria-label="InterviewPrep Pro home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-xl text-violet-300"><FiLayers /></span>
          <span className="text-[15px] font-bold tracking-tight" style={{ color: "var(--text)" }}>InterviewPrep<span className="text-violet-400"> Pro</span></span>
        </Link>
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] subtle">Workspace</p>
        <nav className="flex flex-col gap-1" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium no-underline transition-colors" style={{ color: active ? "var(--accent)" : "var(--muted)", background: active ? "var(--accent-soft)" : "transparent" }}>
                <Icon className="text-[17px]" aria-hidden="true" />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl p-4" style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><span className="text-violet-400"><FiZap /></span>Daily momentum</div>
          <p className="mb-3 text-xs leading-5 muted">Small, consistent sessions build lasting interview confidence.</p>
          <Link href="/study" className="text-xs font-semibold text-violet-400 no-underline">Pick up where you left off <span aria-hidden="true">→</span></Link>
        </div>
        <button onClick={toggleTheme} className="mt-5 flex items-center gap-3 rounded-xl px-3 py-3 text-sm muted hover:bg-[var(--surface-raised)]" aria-label={`Switch to ${state.theme === "dark" ? "light" : "dark"} mode`}>
          {state.theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          {state.theme === "dark" ? "Light appearance" : "Dark appearance"}
        </button>
        <div className="mt-2 flex items-center gap-3 border-t px-2 pt-5" style={{ borderColor: "var(--border)" }}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/20 text-xs font-bold text-violet-300">IP</div>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">Your workspace</p><p className="text-xs subtle">Local progress</p></div>
          <FiChevronDown className="subtle" aria-hidden="true" />
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b px-4 py-3 md:hidden" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
          <Link href="/" className="flex items-center gap-2 text-sm font-bold no-underline" style={{ color: "var(--text)" }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300"><FiLayers /></span>
            InterviewPrep <span className="text-violet-400">Pro</span>
          </Link>
          <button onClick={toggleTheme} className="rounded-lg p-2 muted" aria-label={`Switch to ${state.theme === "dark" ? "light" : "dark"} mode`}>
            {state.theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
        </header>
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t p-2 md:hidden" style={{ borderColor: "var(--border)", background: "var(--surface)" }} aria-label="Mobile navigation">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className="flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] no-underline" style={{ color: active ? "var(--accent)" : "var(--muted)" }}><Icon className="text-lg" aria-hidden="true" />{item.label}</Link>;
          })}
        </nav>
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}
