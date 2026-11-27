import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Clock3, Flame, Play, Sparkles, Target, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAuth } from "../hooks/AuthContext";
import StatCard from "../components/StatCard";
import api, { errorMessage } from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([api.get("/progress"), api.get("/courses")])
      .then(([p, c]) => { setProgress(p.data); setCourses(c.data); })
      .catch((err) => setError(errorMessage(err)));
  }, []);
  const firstName = user?.full_name?.split(" ")[0] || "Learner";
  const activeCourse = progress?.courses?.find((course) => course.progress_percent < 100) || progress?.courses?.[0];
  const recommended = courses.filter((course) => !course.enrolled).slice(0, 3);
  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#342c91] to-[#7061ed] p-7 text-white md:p-9">
        <div className="absolute -right-10 -top-24 h-72 w-72 rounded-full border border-white/10" /><div className="absolute right-10 top-4 h-48 w-48 rounded-full border border-white/10" />
        <div className="relative max-w-2xl"><div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold"><Sparkles size={14} /> YOUR LEARNING SPACE</div><h1 className="font-display text-3xl font-extrabold md:text-4xl">Ready for your next big idea, {firstName}?</h1><p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 md:text-base">Small steps create remarkable progress. Keep your momentum going today.</p><Link to={activeCourse ? `/courses/${activeCourse.id}/lessons` : "/library"} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">{activeCourse ? "Continue learning" : "Explore courses"} <ArrowRight size={16} /></Link></div>
      </section>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BookOpen} label="Enrolled courses" value={progress?.enrolled_courses ?? "—"} note="Keep building your skills" tone="violet" />
        <StatCard icon={Target} label="Lessons completed" value={progress?.completed_lessons ?? "—"} note={`${progress?.overall_progress ?? 0}% overall progress`} tone="blue" />
        <StatCard icon={Trophy} label="Average quiz score" value={`${progress?.average_quiz_score ?? 0}%`} note="Your knowledge in action" tone="amber" />
        <StatCard icon={Flame} label="Learning streak" value="Keep it up" note="A new day is a new chance" tone="green" />
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.4fr_.9fr]">
        <div className="surface p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between"><div><h2 className="font-display text-lg font-extrabold">Course completion</h2><p className="mt-1 text-xs text-slate-400">Progress across your enrolled courses</p></div><span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-brand">All courses</span></div>
          <div className="h-[220px] w-full">{progress?.courses?.length ? <ResponsiveContainer width="100%" height="100%"><BarChart data={progress.courses} layout="vertical" margin={{ left: 8, right: 20, top: 8, bottom: 8 }}><CartesianGrid horizontal={false} stroke="#eef0f6" /><XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#98a0b1", fontSize: 11 }} unit="%" /><YAxis type="category" dataKey="title" width={125} axisLine={false} tickLine={false} tick={{ fill: "#788197", fontSize: 11 }} /><Tooltip formatter={(value) => [`${value}%`, "Complete"]} /><Bar dataKey="progress_percent" fill="#7061ed" radius={[0, 6, 6, 0]} barSize={18} /></BarChart></ResponsiveContainer> : <div className="grid h-full place-items-center text-sm text-slate-400">Enroll in a course to see your progress.</div>}</div>
        </div>
        <div className="surface p-5 md:p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-display text-lg font-extrabold">Continue learning</h2><p className="mt-1 text-xs text-slate-400">Pick up right where you left off</p></div><Clock3 size={19} className="text-slate-400" /></div>
          {activeCourse ? <div className="overflow-hidden rounded-2xl bg-slate-50"><img src={activeCourse.image_url} alt="" className="h-36 w-full object-cover" /><div className="p-4"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-brand">{activeCourse.category}</span><span className="text-xs text-slate-400">{activeCourse.progress_percent}%</span></div><h3 className="mt-2 font-display font-bold">{activeCourse.title}</h3><div className="mt-4 h-2 rounded-full bg-slate-200"><div className="h-2 rounded-full bg-brand" style={{ width: `${activeCourse.progress_percent}%` }} /></div><Link to={`/courses/${activeCourse.id}/lessons`} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand">Resume course <Play size={14} /></Link></div></div> : <div className="rounded-2xl bg-slate-50 p-6 text-center"><p className="text-sm text-slate-500">You haven't enrolled in a course yet.</p><Link to="/library" className="mt-3 inline-block text-sm font-bold text-brand">Explore the library</Link></div>}
        </div>
      </section>
      <section>
        <div className="mb-4 flex items-end justify-between"><div><p className="eyebrow">CURATED FOR YOU</p><h2 className="mt-1 font-display text-xl font-extrabold">Recommended courses</h2></div><Link to="/library" className="text-sm font-bold text-brand">Browse all <ArrowRight className="ml-1 inline" size={15} /></Link></div>
        <div className="grid gap-4 md:grid-cols-3">
          {recommended.map((course) => <Link key={course.id} to={`/courses/${course.id}`} className="surface group overflow-hidden transition hover:-translate-y-1"><img src={course.image_url} alt="" className="h-40 w-full object-cover transition group-hover:scale-[1.02]" /><div className="p-4"><div className="flex justify-between text-xs"><span className="font-semibold text-brand">{course.category}</span><span className="text-slate-400">{course.level}</span></div><h3 className="mt-2 font-display font-bold">{course.title}</h3><p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{course.description}</p></div></Link>)}
          {!recommended.length && !courses.length && <p className="text-sm text-slate-400">Loading course recommendations…</p>}
        </div>
      </section>
    </div>
  );
}
