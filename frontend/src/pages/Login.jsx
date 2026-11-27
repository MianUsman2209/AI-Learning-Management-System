import { useState } from "react";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";
import { errorMessage } from "../services/api";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError(""); setBusy(true);
    try { await login(form.email, form.password); navigate("/dashboard"); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  };
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px]">
          <Link to="/" className="mb-12 inline-flex items-center gap-3 font-display text-xl font-extrabold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white"><GraduationCap size={23} /></span>learnly<span className="text-brand">.</span></Link>
          <p className="eyebrow">WELCOME BACK</p><h1 className="mt-3 font-display text-3xl font-extrabold">Continue your learning journey</h1><p className="mt-2 text-sm leading-6 text-slate-500">Pick up where you left off and keep moving forward.</p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block text-sm font-semibold">Email address<input required type="email" autoComplete="email" className="input mt-2" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label className="block text-sm font-semibold">Password<input required type="password" autoComplete="current-password" className="input mt-2" placeholder="Enter your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
            {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
            <button disabled={busy} className="btn-primary w-full">{busy ? "Signing in..." : "Sign in"} <ArrowRight size={17} /></button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">New to Learnly? <Link to="/register" className="font-bold text-brand hover:underline">Create an account</Link></p>
        </div>
      </section>
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#322b85] via-[#5549c9] to-[#8c78f6] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-28 -top-20 h-96 w-96 rounded-full border-[1px] border-white/10" /><div className="absolute -right-12 -top-4 h-64 w-64 rounded-full border border-white/10" />
        <div className="relative mt-20 max-w-lg"><div className="mb-7 grid h-12 w-12 place-items-center rounded-2xl bg-white/15"><BookOpen /></div><h2 className="font-display text-5xl font-extrabold leading-tight">Learn something that moves you.</h2><p className="mt-5 max-w-md text-lg leading-8 text-indigo-100">Your goals, your pace, your next big idea. Find a little inspiration in every lesson.</p></div>
        <p className="relative text-sm text-indigo-100">Make today count. Your future self will thank you.</p>
      </aside>
    </main>
  );
}
