import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen, Bot, ChartNoAxesColumn, ChevronDown, Compass, GraduationCap,
  LayoutDashboard, LogOut, Menu, Search, Settings, UserRound, X,
} from "lucide-react";
import { useAuth } from "../hooks/AuthContext";

const links = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/courses", label: "My learning", icon: BookOpen },
  { to: "/library", label: "Explore courses", icon: Compass },
  { to: "/progress", label: "Progress", icon: ChartNoAxesColumn },
  { to: "/tutor", label: "AI tutor", icon: Bot, badge: "AI" },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const initials = (user?.full_name || "Learner").split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  const title = location.pathname === "/dashboard" ? "Overview" :
    location.pathname.includes("library") ? "Explore courses" :
    location.pathname.includes("progress") ? "Your progress" :
    location.pathname.includes("tutor") ? "AI tutor" :
    location.pathname.includes("profile") ? "My profile" :
    location.pathname.includes("settings") ? "Settings" : "My learning";

  const sidebar = (
    <div className="flex h-full flex-col px-5 pb-5 pt-7">
      <button onClick={() => navigate("/dashboard")} className="mb-10 flex items-center gap-3 px-2 text-left">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white"><GraduationCap size={23} /></span>
        <span className="font-display text-xl font-extrabold tracking-tight">learnly<span className="text-brand">.</span></span>
      </button>
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Learning space</p>
      <nav className="space-y-1">
        {links.map(({ to, label, icon: Icon, badge }) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) =>
            `nav-active flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? "bg-violet-50 text-brand" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`
          }>
            <Icon size={18} /><span className="flex-1">{label}</span>
            {badge && <span className="rounded-md bg-violet-100 px-1.5 py-0.5 text-[9px] font-extrabold text-brand">{badge}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto">
        <div className="mb-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-500 p-4 text-white">
          <div className="mb-3 grid h-8 w-8 place-items-center rounded-lg bg-white/15"><BookOpen size={16} /></div>
          <p className="text-sm font-bold">Make learning a habit</p>
          <p className="mt-1 text-xs leading-5 text-indigo-100">A little progress each day adds up.</p>
        </div>
        <NavLink to="/settings" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50"><Settings size={18} /> Settings</NavLink>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50"><LogOut size={18} /> Sign out</button>
      </div>
    </div>
  );

  return (
    <div className="page-bg min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] border-r border-slate-100 bg-white lg:block">{sidebar}</aside>
      {open && <div className="fixed inset-0 z-40 lg:hidden"><button aria-label="Close navigation" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-900/40" /><aside className="relative h-full w-[270px] bg-white">{sidebar}</aside></div>}
      <main className="min-h-screen lg:ml-[250px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur md:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="rounded-lg p-2 text-slate-500 lg:hidden" aria-label="Open navigation"><Menu size={21} /></button>
            <div><p className="font-display text-lg font-bold">{title}</p><p className="hidden text-xs text-slate-400 sm:block">Good things happen when you keep learning.</p></div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/library")} className="hidden rounded-xl bg-slate-50 p-2.5 text-slate-500 hover:bg-slate-100 sm:block" aria-label="Search courses"><Search size={18} /></button>
            <button onClick={() => navigate("/profile")} className="flex items-center gap-2 rounded-xl p-1.5 pr-2 text-left hover:bg-slate-50">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-xs font-bold text-brand">{initials}</span>
              <span className="hidden max-w-32 truncate text-sm font-semibold sm:block">{user?.full_name || "Learner"}</span>
              <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
            </button>
          </div>
        </header>
        <div className="mx-auto max-w-[1440px] px-5 py-7 md:px-9 md:py-9"><Outlet /></div>
      </main>
    </div>
  );
}
