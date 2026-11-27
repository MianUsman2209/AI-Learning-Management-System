import { useState } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";
import { errorMessage } from "../services/api";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError(""); setBusy(true);
    try { await register(form.fullName, form.email, form.password); navigate("/dashboard"); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  };
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-5 py-12">
      <div className="w-full max-w-[470px] rounded-3xl border border-slate-100 bg-white p-8 shadow-card sm:p-10">
        <Link to="/login" className="mb-9 inline-flex items-center gap-3 font-display text-xl font-extrabold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white"><GraduationCap size={23} /></span>learnly<span className="text-brand">.</span></Link>
        <p className="eyebrow">START LEARNING</p><h1 className="mt-3 font-display text-3xl font-extrabold">Create your account</h1><p className="mt-2 text-sm text-slate-500">Build new skills one lesson at a time.</p>
        <form onSubmit={submit} className="mt-7 space-y-4">
          <label className="block text-sm font-semibold">Full name<input required minLength="2" maxLength="120" autoComplete="name" className="input mt-2" placeholder="Alex Morgan" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></label>
          <label className="block text-sm font-semibold">Email address<input required type="email" autoComplete="email" className="input mt-2" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label className="block text-sm font-semibold">Password<input required minLength="8" maxLength="128" type="password" autoComplete="new-password" className="input mt-2" placeholder="At least 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
          <button disabled={busy} className="btn-primary w-full">{busy ? "Creating account..." : "Create account"} <ArrowRight size={17} /></button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-brand hover:underline">Sign in</Link></p>
      </div>
    </main>
  );
}
