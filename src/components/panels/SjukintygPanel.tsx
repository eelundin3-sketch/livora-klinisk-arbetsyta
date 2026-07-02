"use client";

import { useState } from "react";
import { frasForIcd } from "@/data/phrases";
import { useStore } from "@/lib/store";
import type { SjukintygArende } from "@/lib/types";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { RegulatoryLine } from "@/components/ui/RegulatoryLine";
import { StateBadge } from "@/components/ui/StateBadge";

/**
 * Sjukintyg med diagnos-kalibrerat frasbibliotek — kodifieringen av de
 * lathundar läkare bygger själva för att slippa FK-kompletteringar.
 *
 * Tre saker är byggda, inte bara sagda:
 * 1. Läkarens egen bedömning av just denna patient har ett eget
 *    obligatoriskt fält som ALDRIG förifylls.
 * 2. Fält där journalen ännu inte stödjer intyget flaggas — de fylls inte i.
 * 3. Signering och inskick till FK är två separata, uttryckliga handlingar.
 */
export function SjukintygPanel({ arende }: { arende: SjukintygArende }) {
  const { markeraKlar, skrivJournalRad } = useStore();
  const fras = frasForIcd(arende.diagnos.icd10);
  const [egenBedomning, setEgenBedomning] = useState("");
  const [signerad, setSignerad] = useState(false);

  const kanSignera =
    egenBedomning.trim().length >= 20 && arende.saknatUnderlag.length === 0;

  const signera = () => {
    setSignerad(true);
    skrivJournalRad(
      arende.patientId,
      `Läkarintyg FK7804 utfärdat: ${arende.diagnos.text} (${arende.diagnos.icd10}), ${arende.begardPeriod.grad} % ${arende.begardPeriod.fran}–${arende.begardPeriod.till}.`,
    );
  };

  const skickaTillFk = () => {
    markeraKlar(arende.id, "Intyg signerat och skickat till FK");
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-ink-2">
          Läkarintyg för sjukpenning (FK7804) ·{" "}
          <span className="font-medium text-ink">
            {arende.diagnos.text} ({arende.diagnos.icd10})
          </span>{" "}
          · {arende.begardPeriod.grad} % · {arende.begardPeriod.fran} –{" "}
          {arende.begardPeriod.till}
        </p>
        <EvidencePopover feature="sjukintyg" />
      </div>

      {arende.saknatUnderlag.length > 0 && (
        <div className="mt-3 rounded-[13px] border border-unverified-line bg-unverified-soft/50 p-4">
          <p className="text-sm font-medium text-unverified">
            Journalen stödjer inte intyget ännu
          </p>
          <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-ink-2">
            {arende.saknatUnderlag.map((s) => (
              <li key={s}>· {s}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">
            Systemet fyller aldrig i det som saknas — det pekar på luckan.
            Komplettera journalen eller dokumentera vid nästa kontakt.
          </p>
        </div>
      )}

      <div className="mt-4 space-y-3">
        <Falt
          rubrik="Sysselsättning (ur ärendet)"
          state="bekraftad"
          labelConfirmed="Ur journalen"
        >
          {arende.sysselsattning}
        </Falt>

        {fras && (
          <>
            <Falt rubrik="Funktionsnedsättning — FK-kalibrerad frasstruktur" state="utkast">
              {fras.funktionsnedsattning}
            </Falt>
            <Falt rubrik="Aktivitetsbegränsning — FK-kalibrerad frasstruktur" state="utkast">
              {fras.aktivitetsbegransning}
            </Falt>
            <Falt rubrik="Medicinsk behandling — FK-kalibrerad frasstruktur" state="utkast">
              {fras.behandling}
            </Falt>
            <p className="rounded-[10px] border border-line bg-card px-3 py-2 text-xs text-muted">
              {fras.fmbRekommendation}
            </p>
          </>
        )}

        <div
          className={`rounded-[13px] border-2 p-4 ${
            egenBedomning.trim().length >= 20
              ? "border-brand-line bg-card"
              : "border-dashed border-unverified bg-card"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink">
              Läkarens egen bedömning av just denna patient — obligatorisk
            </p>
            <span className="text-[11px] font-medium text-unverified">
              Förifylls aldrig
            </span>
          </div>
          <textarea
            value={egenBedomning}
            onChange={(e) => setEgenBedomning(e.target.value)}
            rows={3}
            placeholder="Din fallspecifika bedömning: vad du själv observerat vid besöket, hur begränsningarna yttrar sig hos denna patient i förhållande till arbetsuppgifterna …"
            className="mt-2 w-full rounded-[10px] border border-line bg-canvas p-3 text-sm text-ink outline-none placeholder:text-faint focus:border-brand-line"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!signerad ? (
          <>
            <button
              type="button"
              onClick={signera}
              disabled={!kanSignera}
              className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors enabled:hover:bg-brand-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Granska klart och signera intyg
            </button>
            {!kanSignera && (
              <span className="text-xs text-muted">
                {arende.saknatUnderlag.length > 0
                  ? "Journalunderlaget behöver kompletteras först."
                  : "Kräver din egen bedömningstext (minst några meningar)."}
              </span>
            )}
          </>
        ) : (
          <>
            <StateBadge state="bekraftad" labelConfirmed="Intyg signerat" />
            <button
              type="button"
              onClick={skickaTillFk}
              className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
            >
              Skicka till Försäkringskassan
            </button>
            <span className="text-xs text-muted">
              Inskicket är en egen, uttrycklig handling — aldrig automatiskt.
            </span>
          </>
        )}
      </div>

      <RegulatoryLine text="Fraserna är beprövad struktur i FK:s förväntade språk (DFA-kedjan) — aldrig fallspecifik bedömning. Intyget kan inte signeras utan läkarens egen text, och det skickas aldrig automatiskt: granskningen är verklig, annars gäller inte undantaget." />
    </div>
  );
}

function Falt({
  rubrik,
  state,
  labelConfirmed,
  children,
}: {
  rubrik: string;
  state: "utkast" | "bekraftad";
  labelConfirmed?: string;
  children: string;
}) {
  return (
    <div className="rounded-[13px] border border-line bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          {rubrik}
        </p>
        <StateBadge
          state={state}
          labelDraft="Frasbibliotek · redigeras vid granskning"
          labelConfirmed={labelConfirmed}
        />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">{children}</p>
    </div>
  );
}
