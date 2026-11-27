import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Trophy } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import api, { errorMessage } from "../services/api";

export default function QuizPage() {
  const { quizId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [selected, setSelected] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api.get("/courses").then(async ({ data }) => {
      for (const course of data.filter((item) => item.enrolled)) {
        const response = await api.get(`/courses/${course.id}/quizzes`);
        const found = response.data.find((item) => String(item.id) === quizId);
        if (found) { setQuiz(found); return; }
      }
      setError("Quiz not found in your enrolled courses.");
    }).catch((err) => setError(errorMessage(err)));
  }, [quizId]);
  const submit = async (event) => {
    event.preventDefault(); setBusy(true); setError("");
    try { const response = await api.post(`/quizzes/${quizId}/submit`, { answers: selected }); setResult(response.data); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  };
  if (error && !quiz) return <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>;
  if (!quiz) return <p className="text-sm text-slate-500">Loading quiz…</p>;
  return (
    <div className="mx-auto max-w-3xl"><Link to="/courses" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><ArrowLeft size={16} /> My learning</Link><div className="surface p-6 md:p-9"><p className="eyebrow">KNOWLEDGE CHECK</p><h1 className="mt-2 font-display text-2xl font-extrabold">{quiz.title}</h1><p className="mt-2 text-sm text-slate-500">Choose the best answer for each question.</p>
      {result ? <div className="py-10 text-center"><span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-amber-50 text-amber-500"><Trophy size={30} /></span><p className="mt-5 font-display text-4xl font-extrabold">{result.percent}%</p><p className="mt-2 text-slate-500">You got {result.score} out of {result.total} correct.</p><Link to="/progress" className="btn-primary mt-6">View your progress</Link></div> :
      <form onSubmit={submit} className="mt-7 space-y-6">{quiz.questions.map((question, index) => <fieldset key={question.id} className="rounded-2xl border border-slate-100 p-5"><legend className="px-1 text-sm font-bold">{index + 1}. {question.prompt}</legend><div className="mt-3 space-y-2">{question.options.map((option, optionIndex) => <label key={optionIndex} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${selected[question.id] === optionIndex ? "border-brand bg-violet-50 text-brand" : "border-slate-100 hover:bg-slate-50"}`}><input required type="radio" name={`question-${question.id}`} checked={selected[question.id] === optionIndex} onChange={() => setSelected({ ...selected, [question.id]: optionIndex })} className="accent-indigo-600" />{option}</label>)}</div></fieldset>)}{error && <p role="alert" className="text-sm text-red-600">{error}</p>}<button disabled={busy} className="btn-primary">{busy ? "Submitting..." : "Submit answers"} <CheckCircle2 size={16} /></button></form>}
    </div></div>
  );
}
