import { useState } from "react";
import { Bot, Send, Sparkles, UserRound } from "lucide-react";
import api, { errorMessage } from "../services/api";
import { useAuth } from "../hooks/AuthContext";

export default function AITutor() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([{ role: "assistant", content: `Hi ${user?.full_name?.split(" ")[0] || "there"}! I'm your learning tutor. Ask me about a course concept, and I'll help you work through it.` }]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const send = async (event) => {
    event.preventDefault();
    const text = question.trim();
    if (!text || busy) return;
    setQuestion(""); setError("");
    setMessages((items) => [...items, { role: "user", content: text }]);
    setBusy(true);
    try {
      const { data } = await api.post("/ai-tutor/chat", { question: text });
      setMessages((items) => [...items, { role: "assistant", content: data.answer, source: data.source }]);
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  };
  return (
    <div className="mx-auto max-w-4xl"><div className="mb-6"><p className="eyebrow">YOUR PERSONAL STUDY PARTNER</p><h1 className="mt-2 font-display text-3xl font-extrabold">Ask, explore, understand.</h1><p className="mt-2 text-sm text-slate-500">Your tutor can use lesson materials from courses you are enrolled in.</p></div><section className="surface flex min-h-[65vh] flex-col overflow-hidden"><div className="flex items-center gap-3 border-b border-slate-100 p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-brand"><Bot size={21} /></span><div><h2 className="font-bold">Learnly AI tutor</h2><p className="flex items-center gap-1 text-xs text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Ready to help</p></div><Sparkles className="ml-auto text-violet-400" size={19} /></div><div className="flex-1 space-y-5 overflow-y-auto p-5 md:p-7">{messages.map((message, index) => <div key={index} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${message.role === "assistant" ? "bg-violet-100 text-brand" : "bg-slate-100 text-slate-600"}`}>{message.role === "assistant" ? <Bot size={16} /> : <UserRound size={16} />}</span><div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === "assistant" ? "bg-slate-50 text-slate-700" : "bg-brand text-white"}`}><p className="whitespace-pre-wrap">{message.content}</p>{message.source && <p className="mt-2 text-[10px] opacity-60">Context: {message.source}</p>}</div></div>)}{busy && <p className="ml-11 text-sm text-slate-400">Thinking through that…</p>}{error && <p role="alert" className="ml-11 text-sm text-red-600">{error}</p>}</div><form onSubmit={send} className="flex gap-3 border-t border-slate-100 p-4 md:p-5"><input value={question} onChange={(e) => setQuestion(e.target.value)} className="input" placeholder="Ask a question about what you're learning..." /><button disabled={!question.trim() || busy} className="btn-primary shrink-0 px-4" aria-label="Send message"><Send size={17} /></button></form></section></div>
  );
}
