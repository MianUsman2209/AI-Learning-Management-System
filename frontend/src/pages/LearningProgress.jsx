import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../services/api";
import StatCard from "../components/StatCard";

export default function LearningProgress() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api.get("/progress").then((response) => setData(response.data)).catch((err) => setError(errorMessage(err))); }, []);
  return (
    <div><div className="mb-7"><p className="eyebrow">YOUR GROWTH, AT A GLANCE</p><h1 className="mt-2 font-display text-3xl font-extrabold">Learning progress</h1><p className="mt-2 text-sm text-slate-500">Celebrate what you've completed and see what's next.</p></div>{error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><StatCard icon={CheckCircle2} label="Lessons completed" value={data?.completed_lessons ?? "—"} note={`${data?.total_lessons ?? 0} lessons across enrolled courses`} tone="green" /><StatCard icon={Trophy} label="Average quiz score" value={`${data?.average_quiz_score ?? 0}%`} note="Based on your submitted quizzes" tone="amber" /><StatCard icon={Clock3} label="Overall course progress" value={`${data?.overall_progress ?? 0}%`} note={`${data?.enrolled_courses ?? 0} active courses`} tone="violet" /></div>
      <div className="mt-7 space-y-4">{data?.courses?.map((course) => <article key={course.id} className="surface flex flex-col gap-5 p-5 sm:flex-row sm:items-center"><img src={course.image_url} alt="" className="h-24 w-full rounded-xl object-cover sm:w-36" /><div className="flex-1"><div className="flex justify-between gap-3"><div><p className="text-xs font-bold text-brand">{course.category}</p><h2 className="mt-1 font-display font-extrabold">{course.title}</h2></div><span className="text-sm font-bold text-brand">{course.progress_percent}%</span></div><div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-brand" style={{ width: `${course.progress_percent}%` }} /></div><p className="mt-2 text-xs text-slate-400">{course.lesson_count} lessons</p></div><Link to={`/courses/${course.id}/lessons`} className="btn-secondary shrink-0">Continue <ArrowRight size={15} /></Link></article>)}
        {data && !data.courses.length && <div className="surface p-10 text-center"><p className="font-semibold">Your progress will appear here</p><p className="mt-1 text-sm text-slate-500">Enroll in a course to get started.</p><Link to="/library" className="btn-primary mt-5">Explore courses</Link></div>}</div>
    </div>
  );
}
