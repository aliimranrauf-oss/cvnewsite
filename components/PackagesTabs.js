"use client";
import { useState } from "react";
import { Check } from "./Button";
import { gbp, wa } from "../lib/site";

// Tabs for CV / LinkedIn / Complete / Biography. `dark` = used on the brand home section.
export default function PackagesTabs({ groups, dark = false }) {
  const [id, setId] = useState(groups[0].id);
  const g = groups.find((x) => x.id === id);
  const cols = g.levels.length === 1 ? "xl:max-w-sm" : g.levels.length === 2 ? "sm:grid-cols-2 xl:max-w-3xl" : "sm:grid-cols-2 xl:grid-cols-4";

  return (
    <div>
      <div role="tablist" aria-label="Package type" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {groups.map((x) => {
          const on = x.id === id;
          const cls = dark
            ? on ? "border-white bg-white text-brand" : "border-white/30 text-white hover:bg-white/10"
            : on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink/70 hover:border-brand hover:text-brand";
          return (
            <button key={x.id} role="tab" type="button" aria-selected={on} onClick={() => setId(x.id)}
              className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${cls}`}>
              {x.name}
            </button>
          );
        })}
      </div>
      <p className={`mt-5 max-w-xl leading-relaxed ${dark ? "text-white/75" : "text-ink/70"}`}>{g.blurb}</p>

      <div role="tabpanel" className={`mt-8 grid gap-5 ${cols}`}>
        {g.levels.map((l) => (
          <div key={l.level} className="flex flex-col rounded-3xl border border-line bg-white p-6 text-ink sm:p-7">
            <h3 className="text-xl font-semibold">{l.title || `${l.level} level`}</h3>
            <p className="mt-4 flex items-baseline gap-1"><span className="font-serif text-5xl leading-none">{gbp(l.price)}</span></p>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">{l.for}</p>
            <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-5 text-sm">
              {l.items.map((i) => <li key={i} className="flex gap-2.5"><Check className="mt-0.5 text-brand" />{i}</li>)}
            </ul>
            <a href={wa(`Hi, I'd like the ${g.name} package, ${l.title || `${l.level} level`} (${gbp(l.price)}).`)} target="_blank" rel="noopener noreferrer"
              className="mt-7 rounded-full bg-brand px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-ink">
              Order {l.title ? "now" : l.level}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
