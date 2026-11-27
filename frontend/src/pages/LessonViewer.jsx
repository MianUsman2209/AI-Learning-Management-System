import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, ListVideo } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import api, { errorMessage } from "../services/api";

export default function LessonViewer() {
  const { courseId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [active, setActive] = useState(0);
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const load = () => Promise.all([api.get(`/courses/${courseId}/lessons`), api.get(`/courses/${courseId}`)])
    .then(([lessonResponse, courseResponse]) => { setLessons(lessonResponse.data); setCourse(courseResponse.data); })
    .catch((err) => setError(errorMessage(err)));
  useEffect(() => { load(); }, [courseId]);
  const current = lessons[active];
  const complete = async () => {
    if (!current) return;
    try { await api.post(`/progress/lessons/${current.id}/complete`); await load(); }
    catch (err) { setError(errorMessage(err)); }
  };
  if (error && !lessons.length) return <div className="rounded-xl bg-red-50 p-5 text-sm text-red-700">{error}<p className="mt-2"><Link className="font-bold underline" to={`/courses/${courseId}`}>Go to course page</Link></p></div>;
  if (!current) return <p className="text-sm text-slate-500">Loading lessons…</p>;
  const progress = Math.round(lessons.filter((lesson) => lesson.completed).length / lessons.length * 100);
  return (
    <div className="mx-auto max-w-6xl">
      <Link to={`/courses/${courseId}`} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><ArrowLeft size={16} /> Course overview</Link>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="surface overflow-hidden">
          {current.video_url ? <div className="aspect-video bg-slate-950"><iframe className="h-full w-full" src={current.video_url} title={current.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div> : <div className="grid aspect-video place-items-center bg-gradient-to-br from-indigo-950 to-violet-700 text-white"><div className="text-center"><ListVideo size={40} className="mx-auto text-violet-200" /><p className="mt-3 text-sm text-violet-100">Lesson reading</p></div></div>}
          <div className="p-6 md:p-8"><p className="eyebrow">LESSON {active + 1} OF {lessons.length}</p><h1 className="mt-2 font-display text-2xl font-extrabold">{current.title}</h1><div className="prose prose-slate mt-5 max-w-none whitespace-pre-line leading-7 text-slate-600">{current.content || "Lesson content coming soon."}</div><div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-5"><button disabled={active === 0} onClick={() => setActive(active - 1)} className="btn-secondary disabled:opacity-40"><ArrowLeft size={15} /> Previous</button><button onClick={complete} className={current.completed ? "btn-secondary" : "btn-primary"}>{current.completed ? "Completed" : "Mark complete"} <CheckCircle2 size={16} /></button><button disabled={active === lessons.length - 1} onClick={() => setActive(active + 1)} className="btn-secondary disabled:opacity-40">Next <ArrowRight size={15} /></button></div>{error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}</div>
        </section>
        <aside className="surface p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">COURSE CONTENT</p><h2 className="mt-2 font-display font-extrabold">{course?.title}</h2><div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-brand" style={{ width: `${progress}%` }} /></div><p className="mt-2 text-xs text-slate-500">{progress}% complete</p><div className="mt-5 space-y-1">{lessons.map((lesson, index) => <button key={lesson.id} onClick={() => setActive(index)} className={`flex w-full items-start gap-3 rounded-xl p-3 text-left ${index === active ? "bg-violet-50" : "hover:bg-slate-50"}`}><span className={`mt-0.5 ${lesson.completed ? "text-emerald-500" : "text-slate-300"}`}>{lesson.completed ? <CheckCircle2 size={17} /> : <Circle size={17} />}</span><span><span className={`block text-sm font-semibold ${index === active ? "text-brand" : "text-slate-700"}`}>{lesson.title}</span><span className="mt-1 block text-xs text-slate-400">Lesson {index + 1}</span></span></button>)}</div><Link to={`/courses/${courseId}`} className="mt-4 block text-center text-sm font-bold text-brand">Course details</Link></aside>
      </div>
    </div>
  );
}
