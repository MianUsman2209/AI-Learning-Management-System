import { useState } from "react";
import { Camera, Save, UserRound } from "lucide-react";
import { useAuth } from "../hooks/AuthContext";
import api, { errorMessage } from "../services/api";

export default function StudentProfile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.full_name || "");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async (event) => {
    event.preventDefault(); setBusy(true); setNotice(""); setError("");
    try { const { data } = await api.patch("/students/me", { full_name: name }); updateUser(data); setNotice("Profile updated."); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  };
  const initials = name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="mx-auto max-w-3xl"><div className="mb-7"><p className="eyebrow">YOUR ACCOUNT</p><h1 className="mt-2 font-display text-3xl font-extrabold">My profile</h1><p className="mt-2 text-sm text-slate-500">Manage the personal details on your account.</p></div><section className="surface p-6 md:p-8"><div className="flex items-center gap-4 border-b border-slate-100 pb-6"><span className="grid h-16 w-16 place-items-center rounded-full bg-violet-100 font-display text-xl font-extrabold text-brand">{initials || <UserRound />}</span><div><h2 className="font-display font-bold">{user?.full_name}</h2><p className="text-sm text-slate-500">{user?.email}</p></div><button disabled className="ml-auto flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-400" title="Profile photos are not available yet"><Camera size={15} /> Photo</button></div><form onSubmit={save} className="mt-6 space-y-5"><label className="block text-sm font-semibold">Full name<input className="input mt-2" value={name} onChange={(event) => setName(event.target.value)} minLength="2" maxLength="120" required /></label><label className="block text-sm font-semibold">Email address<input className="input mt-2 bg-slate-50 text-slate-500" value={user?.email || ""} readOnly /></label>{notice && <p role="status" className="text-sm text-emerald-600">{notice}</p>}{error && <p role="alert" className="text-sm text-red-600">{error}</p>}<button disabled={busy} className="btn-primary"><Save size={16} />{busy ? "Saving..." : "Save changes"}</button></form></section></div>
  );
}
