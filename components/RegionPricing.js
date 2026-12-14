"use client";
import { Check } from "./Button";
import useRegion from "./useRegion";
import { REGIONS, REGION_IDS, money, voicePlans, voiceAddons, voiceMeta, chatbotPlan, bundle, bundleSetup } from "../lib/voice";
import { wa } from "../lib/site";

export function RegionSwitch({ region, onChange, dark = false }) {
  return (
    <div role="tablist" aria-label="Country and currency" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {REGION_IDS.map((id) => {
        const on = id === region;
        const cls = dark
          ? on ? "border-white bg-white text-brand" : "border-white/30 text-white hover:bg-white/10"
          : on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink/70 hover:border-brand hover:text-brand";
        return (
          <button key={id} type="button" role="tab" aria-selected={on} onClick={() => onChange(id)} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${cls}`}>
            {REGIONS[id].short} <span className="opacity-70">· {REGIONS[id].currency}</span>
          </button>
        );
      })}
    </div>
  );
}

const orderLink = (plan, region, kind) =>
  wa(`Hi, I'd like the ${kind} ${plan.name} plan (${REGIONS[region].short}): setup ${money(region, plan.setup[region])} and ${money(region, plan.monthly[region])} a month.`);

function Card({ plan, region, kind, popular }) {
  return (
    <div className={`relative flex flex-col rounded-3xl border bg-white p-6 text-ink sm:p-7 ${popular ? "border-brand shadow-xl ring-2 ring-brand/20" : "border-line"}`}>
      {popular && <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">Most chosen</span>}
      <h3 className="text-xl font-semibold">{plan.name}</h3>
      <p className="mt-4 flex items-baseline gap-1.5"><span className="font-serif text-5xl leading-none">{money(region, plan.monthly[region])}</span><span className="text-sm text-ink/60">a month</span></p>
      <p className="mt-2 text-sm font-semibold text-ink/80">+ {money(region, plan.setup[region])} one-time setup</p>
      <p className="mt-4 text-sm leading-relaxed text-ink/65">{plan.for}</p>
      <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-5 text-sm">
        {plan.items.map((i) => <li key={i} className="flex gap-2.5"><Check className="mt-0.5 text-brand" />{i}</li>)}
      </ul>
      {plan.extra && <p className="mt-5 text-xs text-ink/60">Extra minutes: {money(region, plan.extra[region])} each.</p>}
      <a href={orderLink(plan, region, kind)} target="_blank" rel="noopener noreferrer" className="mt-5 rounded-full bg-brand px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-ink">Order {plan.name}</a>
    </div>
  );
}

// kind: "voice" | "chatbot" | "both"
export default function RegionPricing({ kind = "voice", dark = false }) {
  const [region, setRegion] = useRegion();
  const r = REGIONS[region];
  const note = dark ? "text-white/70" : "text-ink/60";
  return (
    <div>
      <RegionSwitch region={region} onChange={setRegion} dark={dark} />
      <p className={`mt-4 text-sm ${note}`}>Prices for {r.label}, in {r.currency}. Fixed local prices, exclude {r.tax}.</p>

      {(kind === "voice" || kind === "both") && (
        <div className="mt-8">
          <div className="grid gap-5 md:grid-cols-3">
            {voicePlans.map((p) => <Card key={p.id} plan={p} region={region} kind="AI Receptionist" popular={p.popular} />)}
          </div>
          <p className={`mt-5 text-sm leading-relaxed ${note}`}>
            Extra website or branch: {money(region, voiceAddons[0].setup[region])} setup + {money(region, voiceAddons[0].monthly[region])} a month.
            Pay 12 months in advance and take {voiceMeta.prepayDiscount}% off the monthly fee. {voiceMeta.notice} notice to cancel. Talks to visitors on your website.
          </p>
        </div>
      )}

      {(kind === "chatbot" || kind === "both") && (
        <div className={kind === "both" ? "mt-12" : "mt-8"}>
          {kind === "both" && <h3 className={`font-serif text-2xl ${dark ? "text-white" : ""}`}>Add the website chatbot</h3>}
          <div className="mt-4 grid gap-5 md:grid-cols-2 xl:max-w-3xl">
            <Card plan={{ ...chatbotPlan, name: "AI Chatbot for Business" }} region={region} kind="monthly" />
            <div className="rounded-3xl bg-mint p-6 text-ink sm:p-7">
              <h3 className="text-xl font-semibold">Bundle with a AI receptionist</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">Take any AI Receptionist plan and the chatbot setup fee drops by {bundle.chatbotSetupDiscount}%, from {money(region, chatbotPlan.setup[region])} to {money(region, bundleSetup(region))}. The monthly fee stays the same.</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {["One persona for both: edit it once", "Voice and chat leads in one place for your team", "Answers stay consistent in voice and in chat"].map((x) => <li key={x} className="flex gap-2.5"><Check className="mt-0.5 text-brand" />{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
