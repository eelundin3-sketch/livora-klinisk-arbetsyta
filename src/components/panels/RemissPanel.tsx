"use client";

import { useState } from "react";
import { MOTTAGAR_ETIKETT, SBAR_UTKAST } from "@/data/sbar";
import { useStore } from "@/lib/store";
import type { RemissArende, RemissMottagare } from "@/lib/types";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { RegulatoryLine } from "@/components/ui/RegulatoryLine";
import { StateBadge } from "@/components/ui/StateBadge";

/**
 * SBAR-remiss, mottagaranpassad. Samma signerade besöksanteckning, olika
 * urval per mottagande specialitet — och skillnaden visas sida vid sida.
 *
 * Urvalet styrs av en regeluppsättning kliniken definierat per mottagare i
 * förväg. Det som utelämnats redovisas öppet med regeln som orsak — inget
 * försvinner i tysthet.
 */
export function RemissPanel({ arende }: { arende: RemissArende }) {
  const { markeraKlar, skrivJournalRad } = useStore();
  const [vald, setVald] = useState<RemissMottagare>("kardiologi");
  const [jamfor, setJamfor] = useState<RemissMottagare | null>(null);
  const [skickade, setSkickade] = useState<RemissMottagare[]>([]);

  const skicka = (m: RemissMottagare) => {
    skrivJournalRad(
      arende.patientId,
      `Remiss skickad till ${MOTTAGAR_ETIKETT[m].toLowerCase()}: ${SBAR_UTKAST[m].situation}`,
    );
    const nya = [...skickade, m];
    setSkickade(nya);
    if (nya.length >= arende.foreslagnaMottagare.length) {
      markeraKlar(arende.id, `${nya.length} remisser granskade och skickade`);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-ink-2">{arende.fragestallning}</p>
        <EvidencePopover feature="sbar_referral" />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {arende.foreslagnaMottagare.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setVald(m);
              if (jamfor === m) setJamfor(null);
            }}
            disabled={skickade.includes(m)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors disabled:opacity-40 ${
              vald === m
                ? "border-brand bg-brand text-white"
                : "border-line bg-card text-ink-2 hover:border-brand-line"
            }`}
          >
            {MOTTAGAR_ETIKETT[m]}
            {skickade.includes(m) && " ✓"}
          </button>
        ))}
        <span className="mx-1 text-line">|</span>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Jämför med:
          <select
            value={jamfor ?? ""}
            onChange={(e) =>
              setJamfor(
                e.target.value === ""
                  ? null
                  : (e.target.value as RemissMottagare),
              )
            }
            className="rounded-md border border-line bg-card px-2 py-1 text-xs text-ink-2"
          >
            <option value="">—</option>
            {arende.foreslagnaMottagare
              .filter((m) => m !== vald)
              .map((m) => (
                <option key={m} value={m}>
                  {MOTTAGAR_ETIKETT[m]}
                </option>
              ))}
          </select>
        </label>
      </div>

      <div className={`mt-4 grid gap-4 ${jamfor ? "lg:grid-cols-2" : ""}`}>
        <SbarKort mottagare={vald} onSkicka={() => skicka(vald)} skickad={skickade.includes(vald)} />
        {jamfor && (
          <SbarKort
            mottagare={jamfor}
            onSkicka={() => skicka(jamfor)}
            skickad={skickade.includes(jamfor)}
          />
        )}
      </div>

      <RegulatoryLine text="Urvalet per mottagare följer klinikens fördefinierade regeluppsättning — systemet lägger ingen ny klinisk bedömning till den signerade anteckningen, och allt som utelämnats redovisas med regeln som orsak. Läkaren granskar innan något skickas." />
    </div>
  );
}

function SbarKort({
  mottagare,
  onSkicka,
  skickad,
}: {
  mottagare: RemissMottagare;
  onSkicka: () => void;
  skickad: boolean;
}) {
  const u = SBAR_UTKAST[mottagare];
  return (
    <div className="flex flex-col rounded-[13px] border border-line bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-display text-base font-medium text-ink">
          Remiss → {MOTTAGAR_ETIKETT[mottagare]}
        </p>
        <StateBadge
          state={skickad ? "bekraftad" : "utkast"}
          labelConfirmed="Granskad · skickad"
        />
      </div>
      <dl className="mt-3 space-y-2.5 text-sm">
        {(
          [
            ["Situation", u.situation],
            ["Bakgrund", u.bakgrund],
            ["Aktuellt", u.aktuellt],
            ["Rekommendation", u.rekommendation],
          ] as const
        ).map(([rubrik, text]) => (
          <div key={rubrik}>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
              {rubrik}
            </dt>
            <dd className="mt-0.5 leading-relaxed text-ink-2">{text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 rounded-[10px] bg-canvas px-3 py-2">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          Utelämnat för denna mottagare — enligt klinikens regel
        </p>
        <ul className="mt-1 space-y-0.5 text-xs leading-relaxed text-muted">
          {u.utelamnat.map((rad) => (
            <li key={rad}>· {rad}</li>
          ))}
        </ul>
      </div>
      {!skickad && (
        <button
          type="button"
          onClick={onSkicka}
          className="mt-3 self-start rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
        >
          Godkänn och skicka
        </button>
      )}
    </div>
  );
}
