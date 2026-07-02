"use client";

import { useMemo, useState } from "react";
import { ARENDEN } from "@/data/arenden";
import { patientAvId } from "@/data/patients";
import { arendeAlderDagar, koSortering } from "@/lib/rules";
import { useStore } from "@/lib/store";
import type { Arende, ArendeTyp } from "@/lib/types";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { FlagBadge } from "@/components/ui/FlagBadge";
import { ArendePanel } from "@/components/panels/ArendePanel";

const TYP_ETIKETT: Record<ArendeTyp, string> = {
  provsvar: "Provsvar",
  recept: "Recept",
  sjukintyg: "Sjukintyg",
  remiss: "Remiss",
  meddelande: "Meddelande",
};

/**
 * Kön: EN skrollbar lista över alla fem ärendetyper.
 *
 * Typerna är filter-chips, inte flikar — en flik säger "fem separata system
 * som råkar dela skal", ett filter säger "en lista att skära i". Sortering:
 * flaggnivå fallande, sedan ålder — det mest brådskande överst utan att
 * användaren sorterar manuellt.
 */
export function Inkorg() {
  const { arendeStatus, idag } = useStore();
  const [filter, setFilter] = useState<Set<ArendeTyp>>(new Set());
  const [oppetArende, setOppetArende] = useState<string | null>(null);

  const synliga = useMemo(() => {
    const oppna = ARENDEN.filter(
      (a) => arendeStatus[a.id]?.status !== "klar",
    );
    const filtrerade =
      filter.size === 0 ? oppna : oppna.filter((a) => filter.has(a.typ));
    return [...filtrerade].sort(koSortering);
  }, [filter, arendeStatus]);

  const klara = ARENDEN.filter((a) => arendeStatus[a.id]?.status === "klar");
  const rodaAntal = synliga.filter(
    (a) => a.typ === "provsvar" && a.flagga === "avvikande_krav_bedomning",
  ).length;

  const vaxlaFilter = (t: ArendeTyp) =>
    setFilter((f) => {
      const ny = new Set(f);
      if (ny.has(t)) ny.delete(t);
      else ny.add(t);
      return ny;
    });

  const antalPerTyp = (t: ArendeTyp) =>
    ARENDEN.filter(
      (a) => a.typ === t && arendeStatus[a.id]?.status !== "klar",
    ).length;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Inkorg</h1>
          <p className="mt-1 text-sm text-muted">
            {synliga.length} väntande ärenden
            {rodaAntal > 0 && (
              <>
                {" "}
                · <span className="font-medium text-danger">{rodaAntal} kräver bedömning</span>
              </>
            )}
            {klara.length > 0 && (
              <> · {klara.length} {klara.length === 1 ? "klart" : "klara"} idag</>
            )}
          </p>
        </div>
        <EvidencePopover feature="queue" align="right" />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(Object.keys(TYP_ETIKETT) as ArendeTyp[]).map((t) => {
          const aktiv = filter.has(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => vaxlaFilter(t)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                aktiv
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-card text-ink-2 hover:border-brand-line"
              }`}
            >
              {TYP_ETIKETT[t]} · {antalPerTyp(t)}
            </button>
          );
        })}
        {filter.size > 0 && (
          <button
            type="button"
            onClick={() => setFilter(new Set())}
            className="rounded-full px-3 py-1 text-xs text-muted underline"
          >
            Rensa filter
          </button>
        )}
      </div>

      <ul className="mt-4 overflow-visible rounded-[18px] border border-line bg-card shadow-sm">
        {synliga.map((a, i) => (
          <ArendeRad
            key={a.id}
            arende={a}
            idag={idag}
            forsta={i === 0}
            oppen={oppetArende === a.id}
            vaxla={() =>
              setOppetArende((o) => (o === a.id ? null : a.id))
            }
          />
        ))}
        {synliga.length === 0 && (
          <li className="px-6 py-16 text-center">
            <p className="font-display text-lg text-ink">Inkorgen är tom.</p>
            <p className="mt-1 text-sm text-muted">
              Alla ärenden är hanterade — gå hem 16:45, inte 18:30.
            </p>
          </li>
        )}
      </ul>

      {klara.length > 0 && (
        <div className="mt-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-wide text-muted">
            Klart idag
          </h2>
          <ul className="mt-2 rounded-[13px] border border-line-2 bg-card/60">
            {klara.map((a) => (
              <li
                key={a.id}
                className="flex items-center gap-3 border-b border-line-2 px-4 py-2.5 text-xs text-muted last:border-b-0"
              >
                <svg width="12" height="12" viewBox="0 0 10 10" className="shrink-0 text-verified" aria-hidden>
                  <path
                    d="M1.5 5.5 4 8l4.5-6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-ink-2">{patientAvId(a.patientId).namn}</span>
                <span>{a.rubrik}</span>
                <span className="ml-auto italic">{arendeStatus[a.id]?.atgard}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function ArendeRad({
  arende,
  idag,
  forsta,
  oppen,
  vaxla,
}: {
  arende: Arende;
  idag: string;
  forsta: boolean;
  oppen: boolean;
  vaxla: () => void;
}) {
  const patient = patientAvId(arende.patientId);
  const alder = arendeAlderDagar(arende.skapad, idag);

  return (
    <li className={`${forsta ? "" : "border-t border-line-2"}`}>
      <button
        type="button"
        onClick={vaxla}
        className={`flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors hover:bg-canvas/60 ${
          oppen ? "bg-canvas/60" : ""
        }`}
      >
        <span className="w-40 shrink-0">
          <span className="block truncate text-sm font-medium text-ink">
            {patient.namn}
          </span>
          <span className="block text-[11px] text-faint">
            {patient.alder} år · {patient.personnummer}
          </span>
        </span>
        <span className="w-24 shrink-0">
          <span className="inline-flex rounded-md border border-line bg-canvas px-2 py-0.5 text-[11px] font-medium text-ink-2">
            {TYP_ETIKETT[arende.typ]}
          </span>
        </span>
        <span className="min-w-0 flex-1 truncate text-sm text-ink-2">
          {arende.rubrik}
        </span>
        {arende.typ === "provsvar" && (
          <FlagBadge flagga={arende.flagga} motivering={arende.flaggMotivering} />
        )}
        <span className="w-16 shrink-0 text-right text-xs text-muted">
          {alder === 0 ? "idag" : alder === 1 ? "1 dag" : `${alder} dagar`}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          aria-hidden
          className={`shrink-0 text-faint transition-transform ${oppen ? "rotate-180" : ""}`}
        >
          <path
            d="M2.5 4.5 6 8l3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {oppen && (
        <div className="border-t border-line-2 bg-canvas/40 px-5 py-5">
          <ArendePanel arende={arende} />
        </div>
      )}
    </li>
  );
}
