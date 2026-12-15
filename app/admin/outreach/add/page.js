import AddForm from "./AddForm";
import { getActor, getTeam } from "../../../../lib/outreach/auth";

export default async function AddLead() {
  const [actor, team] = await Promise.all([getActor(), getTeam()]);
  return (
    <div className="max-w-2xl">
      <h1 className="mb-1 text-2xl font-bold">Add lead</h1>
      <p className="mb-5 text-sm text-ink/70">Type the website, email or number first. If it is already in your list you will see a red warning straight away.</p>
      <AddForm team={team.map((m) => ({ id: m.id, name: m.name }))} meId={actor?.id || ""} />
    </div>
  );
}
