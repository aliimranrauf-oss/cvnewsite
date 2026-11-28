"use client";
import { useEffect, useRef, useState } from "react";
import ScoreRing, { scoreColor } from "../../components/ScoreRing";
import Button, { Check, Cross, WhatsAppIcon } from "../../components/Button";
import { wa } from "../../lib/site";

const field = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-ink/35 focus:border-emerald";
const label = "mb-1.5 block text-sm font-medium";
const steps = ["Reading your CV", "Checking structure and format", "Matching keywords", "Writing your report"];

export default function Checker() {
  const [mode, setMode] = useState("upload");
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | done
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [step, setStep] = useState(0);
  const [role, setRole] = useState("");
  const resultRef = useRef(null);

  useEffect(() => {
    if (status !== "loading") return;
    setStep(0);
    const id = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 2500);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (status === "done") resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [status]);

  function pick(f) {
    if (!f) return;
    if (!/\.(pdf|docx|txt)$/i.test(f.name)) return setError("Upload a PDF, DOCX or TXT file.");
    if (f.size > 4 * 1024 * 1024) return setError("That file is over 4 MB. Upload a smaller file or paste the text.");
    setError("");
    setFile(f);
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    fd.set("consent", fd.get("consent") ? "true" : "false");
    if (mode === "upload") {
      if (!file) return setError("Choose your CV file, or switch to pasting the text.");
      fd.set("file", file);
      fd.delete("text");
    } else {
      fd.delete("file");
      if (String(fd.get("text") || "").trim().length < 200) return setError("Paste your full CV text (at least a few paragraphs).");
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/ats-check", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setResult(data);
      setStatus("done");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  function reset() {
    setResult(null); setFile(null); setStatus("idle"); setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (status === "done" && result) return <Report result={result} role={role} reset={reset} innerRef={resultRef} />;

  return (
    <form onSubmit={submit} className="scroll-mt-24 space-y-6 rounded-3xl border border-line bg-white p-6 shadow-[0_30px_80px_-50px_rgba(11,77,58,0.4)] sm:p-8" noValidate>
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium">Your CV</span>
          <div className="inline-flex rounded-full bg-mint p-1 text-xs font-medium" role="group" aria-label="CV input">
            {[["upload", "Upload file"], ["paste", "Paste text"]].map(([v, l]) => (
              <button type="button" key={v} aria-pressed={mode === v} onClick={() => setMode(v)}
                className={`rounded-full px-3.5 py-1.5 transition-colors ${mode === v ? "bg-emerald text-white" : "text-emerald"}`}>{l}</button>
            ))}
          </div>
        </div>
        {mode === "upload" ? (
          <label
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]); }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-emerald ${drag ? "border-emerald bg-mint" : "border-line bg-paper hover:border-emerald/60"}`}>
            <input type="file" accept=".pdf,.docx,.txt" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
            {file ? (
              <>
                <span className="flex items-center gap-2 font-semibold text-emerald"><Check />{file.name}</span>
                <span className="mt-1 text-sm text-ink/55">{(file.size / 1024).toFixed(0)} KB. Click to choose a different file.</span>
              </>
            ) : (
              <>
                <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 text-emerald" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" /></svg>
                <span className="mt-3 font-semibold">Drop your CV here, or click to browse</span>
                <span className="mt-1 text-sm text-ink/55">PDF, DOCX or TXT, up to 4 MB</span>
              </>
            )}
          </label>
        ) : (
          <textarea name="text" rows={9} className={field} placeholder="Paste the full text of your CV here" aria-label="CV text" />
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="role" className={label}>Job title you are applying for</label>
          <input id="role" name="role" value={role} onChange={(e) => setRole(e.target.value)} className={field} placeholder="e.g. Senior Accountant" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="jobAd" className={label}>Job ad <span className="font-normal text-ink/55">(recommended)</span></label>
          <textarea id="jobAd" name="jobAd" rows={4} className={field} placeholder="Paste the job description. This makes the keyword check much more accurate." />
        </div>
      </div>

      <div className="border-t border-line pt-6">
        <p className="text-sm font-medium">Where should we send your report?</p>
        <div className="mt-3 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>Name</label>
            <input id="name" name="name" autoComplete="name" required className={field} />
          </div>
          <div>
            <label htmlFor="email" className={label}>Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="whatsapp" className={label}>WhatsApp <span className="font-normal text-ink/55">(optional)</span></label>
            <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" className={field} placeholder="+971 50 000 0000" />
          </div>
        </div>
        <label className="mt-5 flex items-start gap-3 text-sm text-ink/70">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[#0b4d3a]" />
          <span>I agree that you may save my details and email me about my CV score and our services. I can opt out at any time.</span>
        </label>
      </div>

      {error && <p role="alert" className="flex items-start gap-2 rounded-xl bg-brick/10 px-4 py-3 text-sm text-brick"><Cross className="mt-0.5 h-4 w-4" />{error}</p>}

      <button type="submit" disabled={status === "loading"} className="flex w-full items-center justify-center gap-3 rounded-full bg-emerald px-6 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-ink disabled:cursor-wait disabled:bg-emerald/80">
        {status === "loading" ? (
          <>
            <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            <span role="status">{steps[step]}</span>
          </>
        ) : "Check my CV"}
      </button>
    </form>
  );
}

function Report({ result, role, reset, innerRef }) {
  const { score, summary, categories, fixes, keywordsFound, keywordsMissing, engine } = result;
  const verdict = score >= 75 ? "Strong" : score >= 50 ? "Passable" : "At risk";
  return (
    <div ref={innerRef} className="scroll-mt-24 space-y-8 rounded-3xl border border-line bg-white p-6 shadow-[0_30px_80px_-50px_rgba(11,77,58,0.4)] sm:p-8">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <ScoreRing value={score} size={132} stroke={11}>
          <span className="font-serif text-5xl leading-none" style={{ color: scoreColor(score) }}>{score}</span>
          <span className="mt-1 text-xs text-ink/55">out of 100</span>
        </ScoreRing>
        <div>
          <p className="font-serif text-3xl" style={{ color: scoreColor(score) }}>{verdict}</p>
          <p className="mt-2 max-w-md leading-relaxed text-ink/75">{summary}</p>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((c) => (
          <div key={c.name}>
            <div className="flex justify-between text-sm"><span className="font-semibold">{c.name}</span><span className="text-ink/55">{c.score}/100</span></div>
            <div className="mt-1.5 h-2 rounded-full bg-line"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${c.score}%`, background: scoreColor(c.score) }} /></div>
            <p className="mt-1.5 text-sm text-ink/65">{c.note}</p>
          </div>
        ))}
      </div>

      {(keywordsFound.length > 0 || keywordsMissing.length > 0) && (
        <div className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold">Keywords found</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              {keywordsFound.length ? keywordsFound.map((k) => <span key={k} className="flex items-center gap-1 rounded-full bg-mint px-3 py-1 text-emerald"><Check className="h-3.5 w-3.5" />{k}</span>) : <span className="text-ink/55">None matched.</span>}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Keywords missing</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              {keywordsMissing.length ? keywordsMissing.map((k) => <span key={k} className="flex items-center gap-1 rounded-full bg-brick/10 px-3 py-1 text-brick"><Cross className="h-3.5 w-3.5" />{k}</span>) : <span className="text-ink/55">Nothing important missing.</span>}
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-line pt-8">
        <h2 className="font-serif text-2xl">Fix these first</h2>
        <ol className="mt-5 space-y-5">
          {fixes.map((f, i) => (
            <li key={f.title} className="flex gap-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald text-sm font-semibold text-white">{i + 1}</span>
              <div><p className="font-semibold">{f.title}</p><p className="mt-1 text-sm leading-relaxed text-ink/70">{f.detail}</p></div>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-2xl bg-ink p-6 text-white">
        <p className="font-serif text-2xl">Want us to fix it for you?</p>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/70">We rewrite your CV for the UK market and deliver your first draft fast. Send us this score and we will tell you exactly what we would change.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href={wa(`Hi, I scored ${score}/100 on your ATS checker${role ? ` for a ${role} role` : ""}. Can you help me improve my CV?`)} variant="light"><WhatsAppIcon /> Improve my score</Button>
          <Button href="/#packages" variant="outlineLight">See packages</Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink/50">
        <p>{engine === "claude" ? "Scored by AI review." : "Quick rules-based check."} An estimate, not a guarantee.</p>
        <button onClick={reset} className="text-sm font-semibold text-emerald hover:underline">Check another CV</button>
      </div>
    </div>
  );
}
