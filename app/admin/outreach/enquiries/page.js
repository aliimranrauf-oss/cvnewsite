import Link from "next/link";
import { select, q } from "../../../../lib/outreach/db";
import { fmtDateTime } from "../../../../lib/outreach/logic";
import { ENQUIRY_STATUSES } from "../../../../lib/outreach/constants";
import { getTeam } from "../../../../lib/outreach/auth";
import { setEnquiryStatus, saveEnquiryNotes, assignEnquiry, convertEnquiry } from "../actions";
import { Chip, card, input, label } from "../ui";
import { SubmitButton, NavButton } from "../Buttons";

export const metadata = { title: "Enquiries" };
const tone = { new: "amber", in_progress: "blue", quoted: "blue", paid: "green", completed: "green", closed: "slate", spam: "red" };

export default async function Enquiries({ searchParams }) {
  const { status = "" } = await searchParams;
  const st = ENQUIRY_STATUSES.includes(status) ? status : "";
  const [rows, team, counts] = await Promise.all([
    select("enquiries", `select=*${st ? `&status=eq.${st}` : ""}&order=created_at.desc&limit=200`),
    getTeam(),
    select("enquiries", "select=status&limit=100000"),
  ]);
  const n = (s) => counts.filter((r) => r.status === s).length;
  const nameOf = (id) => team.find((x) => x.id === id)?.name;
  const leadIds = rows.map((r) => r.lead_id).filter(Boolean);
  return (
    <div className="space-y-5">
      <div><h1 className="text-2xl font-bold">Website enquiries</h1>
        <p className="text-sm text-ink/65">Orders, questions and chat leads from the website. Business enquiries (AI chatbot, receptionist…) can be turned into a lead with one click so they join your pipeline and follow-ups.</p></div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <NavButton href="/admin/outreach/enquiries" variant={!st ? "primary" : "ghost"}>All ({counts.length})</NavButton>
        {ENQUIRY_STATUSES.map((s) => <NavButton key={s} href={`/admin/outreach/enquiries?status=${s}`} variant={st === s ? "primary" : "ghost"}>{s.replace("_", " ")} ({n(s)})</NavButton>)}
      </div>
      {rows.length === 0 && <p className={`${card} text-sm text-ink/70`}>Nothing here.</p>}
      <div className="space-y-3">
        {rows.map((e) => {
          const hid = <input type="hidden" name="id" value={e.id} />;
          return (
            <details key={e.id} className={`${card} !p-4`} open={e.status === "new"}>
              <summary className="flex cursor-pointer flex-wrap items-center gap-2 text-sm">
                <Chip tone={tone[e.status]}>{e.status.replace("_", " ")}</Chip>
                <b>{e.name}</b><span className="text-ink/60">{e.service || e.type}</span>
                {e.lead_id && <Chip tone="green">lead</Chip>}{nameOf(e.assigned_to) && <Chip>{nameOf(e.assigned_to)}</Chip>}
                <span className="ml-auto text-xs text-ink/50">{fmtDateTime(e.created_at)}</span>
              </summary>
              <div className="mt-3 space-y-3 border-t border-line pt-3 text-sm">
                <p className="text-xs text-ink/60">{e.type}{e.level ? ` · ${e.level}` : ""}{e.target_role ? ` · ${e.target_role}` : ""} · prefers {e.contact_method || "email"}</p>
                <p className="flex flex-wrap gap-3"><a className="text-brand hover:underline" href={`mailto:${e.email}`}>{e.email}</a>{e.phone && <a className="text-brand hover:underline" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${String(e.phone).replace(/\D/g, "")}`}>{e.phone} (WhatsApp)</a>}</p>
                <pre className="whitespace-pre-wrap rounded-xl bg-paper p-3 font-sans">{e.message}</pre>
                <div className="flex flex-wrap items-end gap-4">
                  <form action={setEnquiryStatus} className="flex items-end gap-2">{hid}<div><span className={label}>Status</span><select name="status" defaultValue={e.status} className={`${input} !w-auto`}>{ENQUIRY_STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}</select></div><SubmitButton doneText="Saved">Save</SubmitButton></form>
                  <form action={assignEnquiry} className="flex items-end gap-2">{hid}<div><span className={label}>Assigned to</span><select name="assigned_to" defaultValue={e.assigned_to || ""} className={`${input} !w-auto`}><option value="">—</option>{team.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div><SubmitButton doneText="Saved">Save</SubmitButton></form>
                  {e.lead_id
                    ? <NavButton href={`/admin/outreach/company/${e.lead_id}`} variant="ok">Open lead →</NavButton>
                    : <form action={convertEnquiry}>{hid}<SubmitButton variant="primary" pendingText="Creating…" doneText="Created">Convert to lead</SubmitButton></form>}
                </div>
                <form action={saveEnquiryNotes}>{hid}<span className={label}>Internal notes</span><textarea name="notes" rows={2} defaultValue={e.notes || ""} className={input} /><SubmitButton className="mt-2" doneText="Saved">Save notes</SubmitButton></form>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
