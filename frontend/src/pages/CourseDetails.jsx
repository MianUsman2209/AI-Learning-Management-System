import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, GraduationCap, Play } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { errorMessage } from "../services/api";

export default function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.get(`/courses/${courseId}`).then((res) => setCourse(res.data)).catch((err) => setError(errorMessage(err))); }, [courseId]);
  const enroll = async () => {
    setBusy(true); setError("");
    try { const response = await api.post(`/courses/${courseId}/enroll`); setCourse(response.data); navigate(`/courses/${courseId}/lessons`); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  };
  if (!course && !error) return <p className="text-sm text-slate-500">Loading course…</p>;
  if (error && !course) return <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>;
  return (
    <div className="mx-auto max-w-5xl">
      <Link to="/library" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><ArrowLeft size={16} /> Back to courses</Link>
      <div className="surface overflow-hidden">
        <div className="relative h-64 md:h-[370px]"><img src={course.image_url} alt="" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" /><div className="absolute bottom-7 left-7 right-7 text-white md:bottom-9 md:left-10"><span className="rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold backdrop-blur">{course.category}</span><h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold md:text-4xl">{course.title}</h1></div></div>
        <div className="grid gap-8 p-6 md:grid-cols-[1fr_290px] md:p-10">
          <div><h2 className="font-display text-xl font-extrabold">About this course</h2><p className="mt-3 leading-7 text-slate-600">{course.description}</p><div className="mt-8"><h3 className="font-display text-lg font-bold">What you'll learn</h3><ul className="mt-4 space-y-3 text-sm text-slate-600">{["Understand core concepts through guided lessons", "Apply your skills with practical examples", "Check your understanding with a course quiz"].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 size={17} className="shrink-0 text-emerald-500" />{item}</li>)}</ul></div><div className="mt-8"><h3 className="font-display text-lg font-bold">Course curriculum</h3><div className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-100">{course.lesson_titles.map((title, index) => <div key={title} className="flex items-center gap-3 px-4 py-3 text-sm"><span className="grid h-7 w-7 place-items-center rounded-lg bg-violet-50 text-xs font-bold text-brand">{index + 1}</span><span className="text-slate-600">{title}</span></div>)}</div></div>{course.enrolled && course.quiz_ids?.length > 0 && <div className="mt-8"><h3 className="font-display text-lg font-bold">Course quiz</h3><Link to={`/quizzes/${course.quiz_ids[0]}`} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand">Take the quiz <ArrowRight size={15} /></Link></div>}</div>
          <aside><div className="rounded-2xl bg-slate-50 p-5"><div className="mb-4 flex items-center gap-3 text-sm text-slate-600"><BookOpen size={17} className="text-brand" />{course.lesson_count} lessons</div><div className="mb-4 flex items-center gap-3 text-sm text-slate-600"><Clock3 size={17} className="text-brand" />{course.duration_hours} hours</div><div className="mb-5 flex items-center gap-3 text-sm text-slate-600"><GraduationCap size={17} className="text-brand" />{course.level}</div>{course.enrolled ? <Link to={`/courses/${course.id}/lessons`} className="btn-primary w-full">Continue course <Play size={15} /></Link> : <button disabled={busy} onClick={enroll} className="btn-primary w-full">{busy ? "Enrolling..." : "Enroll for free"} <ArrowRight size={15} /></button>}{error && <p role="alert" className="mt-3 text-xs text-red-600">{error}</p>}</div></aside>
        </div>
      </div>
    </div>
  );
}
