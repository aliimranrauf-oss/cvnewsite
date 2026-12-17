"use client";
import { PICKABLE, KINDS } from "../../../../../lib/outreach/servicecopy";

export default function ServicePicker({ services, kind, onChange }) {
  const toggle = (s) => onChange(services.includes(s) ? services.filter((x) => x !== s) : [...services, s], kind);
  return (
    <fieldset className="rounded-xl border border-line bg-paper p-3">
      <legend className="px-1 text-xs font-semibold text-ink/70">Services to include (tick one or more)</legend>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {PICKABLE.map((s) => <label key={s} className="flex items-center gap-1.5"><input type="checkbox" checked={services.includes(s)} onChange={() => toggle(s)} /> {s}</label>)}
      </div>
      <label className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink/70">Message type
        <select value={kind} onChange={(e) => onChange(services, e.target.value)} className="rounded-lg border border-line bg-white px-2 py-1 text-sm">
          {KINDS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </label>
    </fieldset>
  );
}
