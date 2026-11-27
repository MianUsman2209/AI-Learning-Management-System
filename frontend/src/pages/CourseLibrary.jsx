import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../services/api";

export default function CourseLibrary({ enrolledOnly = false }) {
  const [courses, setCourses] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  useEffect(() => { api.get("/courses").then((response) => setCourses(response.data)).catch((err) => setError(errorMessage(err))); }, []);
  const filtered = useMemo(() => courses.filter((course) => {
    const matches = `${course.title} ${course.category} ${course.description}`.toLowerCase().includes(query.toLowerCase());
    return matches && (!enrolledOnly || course.enrolled);
  }), [courses, query, enrolledOnly]);
  return (
    <div>
      <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">{enrolledOnly ? "YOUR JOURNEY" : "FIND YOUR NEXT SKILL"}</p><h1 className="mt-2 font-display text-3xl font-extrabold">{enrolledOnly ? "My learning" : "Explore courses"}</h1><p className="mt-2 text-sm text-slate-500">{enrolledOnly ? "All the courses you've started, in one place." : "Discover practical courses designed to help you grow."}</p></div><label className="relative block w-full md:max-w-xs"><Search size={17} className="absolute left-3.5 top-3.5 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} className="input pl-10" placeholder="Search courses..." /></label></div>
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((course) => <article key={course.id} className="surface overflow-hidden"><Link to={`/courses/${course.id}`}><img src={course.image_url} alt="" className="h-48 w-full object-cover" /></Link><div className="p-5"><div className="flex items-center justify-between"><span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-brand">{course.category}</span><span className="text-xs text-slate-400">{course.level}</span></div><h2 className="mt-3 font-display text-lg font-extrabold">{course.title}</h2><p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">{course.description}</p><div className="mt-4 flex items-center gap-4 text-xs text-slate-400"><span className="flex items-center gap-1"><BookOpen size={14} /> {course.lesson_count} lessons</span><span>{course.duration_hours} hours</span></div>{course.enrolled && <div className="mt-4"><div className="mb-1.5 flex justify-between text-xs"><span className="text-slate-500">Progress</span><span className="font-bold text-brand">{course.progress_percent}%</span></div><div className="h-1.5 rounded-full bg-slate-100"><div className="h-1.5 rounded-full bg-brand" style={{ width: `${course.progress_percent}%` }} /></div></div>}<Link to={course.enrolled ? `/courses/${course.id}/lessons` : `/courses/${course.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">{course.enrolled ? "Continue learning" : "View course"} <ArrowRight size={15} /></Link></div></article>)}
      </div>
      {!filtered.length && !error && <div className="surface p-12 text-center"><BookOpen className="mx-auto text-slate-300" size={32} /><p className="mt-3 font-semibold">{enrolledOnly ? "No courses in your learning list yet" : "No courses match your search"}</p><p className="mt-1 text-sm text-slate-500">{enrolledOnly ? "Explore the library and enroll in your first course." : "Try searching for a different topic."}</p>{enrolledOnly && <Link to="/library" className="btn-primary mt-5">Explore courses</Link>}</div>}
    </div>
  );
}
