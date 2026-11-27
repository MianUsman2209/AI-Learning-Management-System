import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function Settings() {
  const [dark, setDark] = useState(() => localStorage.getItem("lms_theme") === "dark");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("lms_theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <div className="mx-auto max-w-3xl"><div className="mb-7"><p className="eyebrow">MAKE IT YOURS</p><h1 className="mt-2 font-display text-3xl font-extrabold">Settings</h1><p className="mt-2 text-sm text-slate-500">Personalize your learning experience.</p></div><section className="surface flex items-center gap-4 p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-brand">{dark ? <Moon size={20} /> : <Sun size={20} />}</span><div className="flex-1"><h2 className="font-bold">Appearance</h2><p className="mt-1 text-sm text-slate-500">Choose the look that works best for you.</p></div><button role="switch" aria-checked={dark} onClick={() => setDark(!dark)} className={`relative h-7 w-12 rounded-full transition ${dark ? "bg-brand" : "bg-slate-200"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${dark ? "left-6" : "left-1"}`} /></button></section><p className="mt-4 flex items-center gap-2 text-xs text-slate-400"><Sun size={14} /> Light <span className="mx-1">·</span><Moon size={14} /> Dark mode preference is saved on this device.</p></div>
  );
}
