"use client";
import { useState, useTransition } from "react";
import { previewImport, confirmImport, readPdf } from "../actions";
import { Btn } from "../Buttons";

const tone = { new: "text-emerald-700", duplicate: "text-amber-700", invalid: "text-brick" };

export default function ImportForm() {
  const [text, setText] = useState("");
  const [rows, setRows] = useState(null);
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  const count = (s) => rows?.filter((r) => r.state === s).length || 0;

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setRows(null); setMsg("");
    start(async () => {
      if (!/\.pdf$/i.test(f.name)) return setText(await f.text());
      if (f.size > 900_000) return setMsg("Choose a PDF smaller than 900 KB.");
      const fd = new FormData(); fd.set("file", f);
      const r = await readPdf(fd);
      setText(r.csv || ""); setMsg(r.error || "PDF read. Check the lines below, then press Preview.");
    });
  };
  const preview = () => start(async () => { const r = await previewImport(text); setRows(r.rows); setMsg(""); });
  const confirm = () => start(async () => { const r = await confirmImport(text); setMsg(`Saved ${r.saved} new leads.`); setRows(null); setText(""); });

  return (
    <div className="space-y-4">
      <p className="text-sm font-bold">Upload a CSV or PDF file</p>
      <input type="file" aria-label="Upload a CSV or PDF file" accept=".csv,text/csv,.pdf,application/pdf" onChange={onFile} className="block w-full cursor-pointer rounded-xl border-2 border-dashed border-brand bg-mint p-4 text-sm file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand file:px-5 file:py-2.5 file:text-sm file:font-semibold file:text-white" />
      <textarea value={text} onChange={(e) => { setText(e.target.value); setRows(null); }} rows={5} placeholder={"name,website,email,whatsapp\nAcme Ltd,acme.com,hello@acme.com,0300 1234567"} className="w-full rounded-xl border border-line bg-white p-3 font-mono text-xs" />
      <Btn type="button" disabled={!text.trim()} busy={pending && !rows} busyText="Checking…" onClick={preview}>Preview</Btn>
      {msg && <p className="text-sm font-semibold text-emerald-700">{msg}</p>}
      {rows && (
        <div className="space-y-3">
          <p className="text-sm"><b className="text-emerald-700">{count("new")} new</b> · <b className="text-amber-700">{count("duplicate")} duplicates</b> · <b className="text-brick">{count("invalid")} invalid</b>{rows.length >= 1000 && " (first 1000 rows only)"}</p>
          <div className="max-h-96 overflow-auto rounded-xl border border-line bg-white">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-mint"><tr>{["Row", "Result", "Name", "Domain", "Email", "WhatsApp", "Note"].map((h) => <th key={h} className="px-2 py-1.5">{h}</th>)}</tr></thead>
              <tbody>{rows.map((r) => (
                <tr key={r.n} className="border-t border-line"><td className="px-2 py-1">{r.n}</td><td className={`px-2 py-1 font-semibold ${tone[r.state]}`}>{r.state}</td><td className="px-2 py-1">{r.name}</td><td className="px-2 py-1">{r.website}</td><td className="px-2 py-1">{r.email}</td><td className="px-2 py-1">{r.whatsapp}</td><td className="px-2 py-1">{r.note}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <Btn type="button" disabled={!count("new")} busy={pending} busyText="Saving…" onClick={confirm}>{`Save ${Math.min(count("new"), 300)} new leads`}</Btn>
          {count("new") > 300 && <p className="text-xs text-ink/60">Max 300 per import. Upload the file again afterwards for the rest (saved rows will show as duplicates).</p>}
        </div>
      )}
    </div>
  );
}
