import AddForm from "./AddForm";
import { getActor, getTeam } from "../../../../lib/outreach/auth";
import { select } from "../../../../lib/outreach/db";
import { addedInfo, fmtFull } from "../../../../lib/outreach/logic";
import { Badge, card } from "../ui";
import { NavButton } from "../Buttons";

export default async function AddLead() {
  const [actor, team, recent] = await Promise.all([
    getActor(), getTeam(),
    select("ot_companies", "select=id,name,status,created_at,assigned_to&order=created_at.desc&limit=10"),
  ]);
  const added = await addedInfo(recent.map((c) => c.id));
  const nameOf = (id) => team.find((x) => x.id === id)?.name;
  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 text-2xl font-bold">Add lead</h1>
      <p className="mb-5 text-sm text-ink/70">Type the website, email or number first. If it is already in your list you will see a red warning straight away.</p>
      <AddForm team={team.map((m) => ({ id: m.id, name: m.name }))} meId={actor?.id || ""} />

      <h2 className="mb-2 mt-8 text-lg font-bold">Recently added</h2>
      {recent.length === 0 ? <p className={`${card} text-sm text-ink/70`}>No leads yet.</p> : (
        <div className={`${card} divide-y divide-line !p-0`}>
          {recent.map((c) => {
            const a = added[c.id];
            const by = nameOf(a?.by) || nameOf(c.assigned_to);
            return (
              <div key={c.id} className="flex flex-wrap items-center gap-2 px-4 py-2.5 text-sm">
                <span className="font-semibold">{c.name}</span> <Badge status={c.status} />
                <span className="text-xs text-ink/60">{by ? `added by ${by}` : "added by —"} · {fmtFull(a?.at || c.created_at)}</span>
                <span className="ml-auto"><NavButton href={`/admin/outreach/company/${c.id}`}>Open</NavButton></span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
