"use client";

import { ActionLabel } from "@/components/core/ActionLabels";
import { useState } from "react";

export type SelectorCopy = {
    title: string;
    intro: string;
    siteQuestion: string;
    sites: { cage: string; wellboat: string };
    flowQuestion: string;
    flows: { standard: string; high: string };
    resultLabel: string;
    confirm: string;
    contact: string;
};

type Unit = { unit: string; kind: string; capacity: string; notes: string };

const optionClass = (active: boolean) => `min-h-11 rounded-[4px] border px-4 py-2.5 text-left text-[0.95rem] transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] motion-reduce:active:scale-100 ${active ? "border-(--brand-blue) bg-(--brand-blue) text-white" : "border-(--brand-blue)/25 text-(--brand-blue) hover:border-(--brand-blue)"}`;

export function DosingSelector({ copy, units, unitLabel }: { copy: SelectorCopy; units: Unit[]; unitLabel: string }) {
    const [site, setSite] = useState<"cage" | "wellboat">("cage");
    const [flow, setFlow] = useState<"standard" | "high">("standard");
    const recommended = site === "wellboat" ? "W" : flow === "high" ? "N" : "S";
    const unit = units.find((item) => item.unit === recommended);

    return (
        <div className="mt-14 border-t-2 border-(--brand-cyan) pt-8">
            <h3 className="text-2xl text-(--brand-blue)">{copy.title}</h3>
            <p className="mt-3 max-w-3xl leading-7 text-(--brand-dark)/80">{copy.intro}</p>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr_1.1fr] lg:items-start">
                <fieldset>
                    <legend className="text-sm font-semibold text-(--brand-blue)">{copy.siteQuestion}</legend>
                    <div className="mt-3 flex flex-col gap-2">
                        {(["cage", "wellboat"] as const).map((option) => <button key={option} aria-pressed={site === option} className={optionClass(site === option)} onClick={() => setSite(option)} type="button"><ActionLabel name={option}>{copy.sites[option]}</ActionLabel></button>)}
                    </div>
                </fieldset>
                <fieldset disabled={site === "wellboat"} className={site === "wellboat" ? "opacity-45" : ""}>
                    <legend className="text-sm font-semibold text-(--brand-blue)">{copy.flowQuestion}</legend>
                    <div className="mt-3 flex flex-col gap-2">
                        {(["standard", "high"] as const).map((option) => <button key={option} aria-pressed={flow === option} className={optionClass(flow === option && site !== "wellboat")} onClick={() => setFlow(option)} type="button"><ActionLabel name={option}>{copy.flows[option]}</ActionLabel></button>)}
                    </div>
                </fieldset>
                <div aria-live="polite" className="self-start rounded-[8px] bg-(--brand-blue-soft) p-6 lg:p-8">
                    <p className="text-sm font-semibold uppercase text-(--brand-ink-muted)">{copy.resultLabel}</p>
                    {unit ? <>
                        <p className="mt-2 font-heading text-4xl text-(--brand-blue)">{unitLabel} {unit.unit}</p>
                        <p className="mt-1 text-sm font-semibold uppercase text-(--brand-ink-muted)">{unit.kind} · {unit.capacity}</p>
                        <p className="mt-3 leading-7">{unit.notes}</p>
                    </> : null}
                    <p className="mt-4 text-sm leading-6 text-(--brand-dark)/70">{copy.confirm} <a className="underline underline-offset-4 hover:text-(--brand-blue)" href="/contact">{copy.contact}</a></p>
                </div>
            </div>
        </div>
    );
}
