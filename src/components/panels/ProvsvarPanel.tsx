"use client";

import { useState } from "react";
import { patientAvId } from "@/data/patients";
import { useStore } from "@/lib/store";
import type { ProvsvarArende } from "@/lib/types";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { RegulatoryLine } from "@/components/ui/RegulatoryLine";

/**
 * Provsvarspanelen.
 *
 * Normala svar: tre manuella steg (meddela patient, vidimera, journalrad)
 * blir EN knapp. Röda svar: ingen genväg finns — bara full granskning där
 * läkaren skriver sin egen bedömning. Skillnaden är byggd, inte påstådd.
 */
export function ProvsvarPanel({ arende }: { arende: ProvsvarArende }) {
  const { markeraKlar, skrivJournalRad, skickaMeddelande } = useStore();
  const patient = patientAvId(arende.patientId);
  const [bedomning, setBedomning] = useState("");

  const kanal = patient.kommunikation?.kanal === "brev" ? "brev" : "1177";

  const bekraftaNormal = () => {
    skickaMeddelande(
      arende.patientId,
      kanal,
      "Dina provsvar är normala. Ingen åtgärd behövs.",
    );
    skrivJournalRad(
      arende.patientId,
      `Provsvar bedömda som normala. Patient informerad ${kanal === "brev" ? "per brev" : "digitalt via 1177"}.`,
    );
    markeraKlar(arende.id, "Vidimerat · patient informerad · journalfört");
  };

  const vidimeraVantat = () => {
    skrivJournalRad(
      arende.patientId,
      "Provsvar vidimerade. Avvikelse förenlig med känd, behandlad diagnos — ingen åtgärd.",
    );
    markeraKlar(arende.id, "Vidimerat utan åtgärd");
  };

  const signeraBedomning = () => {
    skrivJournalRad(arende.patientId, `Provsvar bedömda: ${bedomning}`);
    markeraKlar(arende.id, "Bedömning signerad");
  };

  return (
    <div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wide text-muted">
            <th className="pb-2 font-semibold">Analys</th>
            <th className="pb-2 font-semibold">Värde</th>
            <th className="pb-2 font-semibold">Referens</th>
            <th className="pb-2 font-semibold">Labbflagga</th>
            <th className="pb-2 font-semibold">Tidigare</th>
          </tr>
        </thead>
        <tbody>
          {arende.varden.map((v) => (
            <tr key={v.analys} className="border-t border-line-2">
              <td className="py-2 font-medium text-ink">{v.analys}</td>
              <td className={`py-2 ${v.flaggadAvLab ? "font-semibold text-danger" : "text-ink-2"}`}>
                {v.varde}
              </td>
              <td className="py-2 text-muted">{v.referens}</td>
              <td className="py-2 text-xs text-muted">
                {v.flaggadAvLab ? "★ utanför referens" : "—"}
              </td>
              <td className="py-2 text-xs text-muted">
                {v.tidigare
                  ? v.tidigare.map((t) => `${t.varde} (${t.datum})`).join(" · ")
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {arende.flagga === "normal" && (
        <div className="mt-4">
          {patient.kommunikation && (
            <p className="mb-3 rounded-[10px] border border-brand-line bg-brand-soft/50 px-3 py-2 text-xs text-ink-2">
              Kanal: <span className="font-medium">Brev</span> — patienten har
              flaggan ”{patient.kommunikation.flagga}”, satt av personal.
              Systemet läser bara flaggan; det bedömer aldrig självt vem som
              behöver annan kanal.
            </p>
          )}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={bekraftaNormal}
              className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
            >
              Bekräfta normalt och informera patient
            </button>
            <span className="text-xs text-muted">
              1 klick ersätter tre steg: meddelande{kanal === "brev" ? " (brev)" : " (1177)"} ·
              vidimering · journalrad
            </span>
            <span className="ml-auto">
              <EvidencePopover feature="normal_flow" />
            </span>
          </div>
          <RegulatoryLine text="Knappen finns bara på svar utan avvikelse att ta ställning till. Signeringen förblir en läkarhandling — ”en handpåläggning, en säkerhetsgrej” — den utförs, aldrig ersätts." />
        </div>
      )}

      {arende.flagga === "avvikande_vantat" && (
        <div className="mt-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={vidimeraVantat}
              className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
            >
              Vidimera — avvikelse väntad, ingen åtgärd
            </button>
            <span className="text-xs text-muted">
              Regelspåret ovan visar varför avvikelsen är väntad. Beslutet är ditt.
            </span>
            <span className="ml-auto">
              <EvidencePopover feature="severity" />
            </span>
          </div>
          <RegulatoryLine text="Flaggan ”väntat” kommer från labbets flagga plus regler mot redan dokumenterade fakta (känd diagnos, liten avvikelse, oförändrad trend) — aldrig från en bedömning av patientens tillstånd." />
        </div>
      )}

      {arende.flagga === "avvikande_krav_bedomning" && (
        <div className="mt-4">
          <div className="rounded-[13px] border border-danger-line bg-danger-soft/40 p-4">
            <p className="text-sm font-medium text-danger">
              Ingen genväg finns för det här svaret.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-2">
              Svaret kräver din bedömning. Skriv bedömning och åtgärd — utan
              text går det inte att signera.
            </p>
            <textarea
              value={bedomning}
              onChange={(e) => setBedomning(e.target.value)}
              placeholder="Din bedömning och åtgärd, t.ex. utredning, kontakt med patienten, remiss …"
              rows={3}
              className="mt-3 w-full rounded-[10px] border border-line bg-card p-3 text-sm text-ink outline-none placeholder:text-faint focus:border-brand-line"
            />
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={signeraBedomning}
                disabled={bedomning.trim().length < 10}
                className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors enabled:hover:bg-brand-2 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Signera bedömning
              </button>
              {bedomning.trim().length < 10 && (
                <span className="text-xs text-muted">
                  Kräver din egen bedömningstext.
                </span>
              )}
              <span className="ml-auto">
                <EvidencePopover feature="severity" />
              </span>
            </div>
          </div>
          <RegulatoryLine text="Systemet rangordnar aldrig svar efter klinisk allvarlighet i sak — flaggan pekar på labbets markering och regelspårets fakta. Bedömningen av vad som ska göras är och förblir läkarens." />
        </div>
      )}
    </div>
  );
}
