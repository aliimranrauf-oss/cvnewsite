import { select, q } from "../../../../lib/outreach/db";
import WhatsAppForm from "./WhatsAppForm";

export default async function LogWhatsApp({ searchParams }) {
  const { company: cid = "", number = "" } = await searchParams;
  const [c] = cid ? await select("ot_companies", `select=id,name&id=eq.${q(cid)}`) : [];
  const templates = await select("ot_templates", "channel=eq.whatsapp&order=name.asc&select=id,name");
  // datetime-local default in Karachi time
  const now = new Intl.DateTimeFormat("sv-SE", { timeZone: process.env.OUTREACH_TZ || "Asia/Karachi", dateStyle: "short", timeStyle: "short" }).format(new Date()).replace(" ", "T");
  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 text-2xl font-bold">Log WhatsApp</h1>
      <p className="mb-5 text-sm text-ink/70">Send the message in WhatsApp as usual, then log it here. If the number is already saved, the company is filled in automatically.</p>
      <WhatsAppForm companyId={c?.id} companyName={c?.name} number={number} templates={templates} nowLocal={now} />
    </div>
  );
}
