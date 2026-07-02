"use client";

import { useStore } from "@/lib/store";
import type { MeddelandeArende } from "@/lib/types";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { RegulatoryLine } from "@/components/ui/RegulatoryLine";
import { StateBadge } from "@/components/ui/StateBadge";

/**
 * 1177-bryggan: patientens råtext omstrukturerad till journalmallens fält —
 * i kö tills läkaren godkänner. Extraktion, aldrig tolkning: bara det
 * patienten faktiskt skrivit, omflyttat. Ingen klinisk slutsats läggs till.
 */
export function MeddelandePanel({ arende }: { arende: MeddelandeArende }) {
  const { markeraKlar, skrivJournalRad } = useStore();

  const godkann = () => {
    skrivJournalRad(
      arende.patientId,
      `1177-kontakt införd i journal: ${arende.extraktion
        .map((e) => `${e.falt}: ${e.innehall}`)
        .join(" · ")}`,
    );
    markeraKlar(arende.id, "Strukturerat och infört i journalen");
  };

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[13px] border border-line bg-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
            Patientens meddelande via 1177 — oredigerat
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-2">
            {arende.ratext}
          </p>
        </div>

        <div className="rounded-[13px] border border-line bg-card p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
              Strukturerat till journalmall
            </p>
            <StateBadge state="utkast" />
          </div>
          <dl className="mt-2 space-y-2.5 text-sm">
            {arende.extraktion.map((e) => (
              <div key={e.falt}>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {e.falt}
                </dt>
                <dd className="mt-0.5 leading-relaxed text-ink-2">
                  {e.innehall}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={godkann}
          className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
        >
          Godkänn och för in i journalen
        </button>
        <span className="text-xs text-muted">
          Ingenting skrivs i journalen före ditt godkännande.
        </span>
        <span className="ml-auto">
          <EvidencePopover feature="ehr_bridge" />
        </span>
      </div>

      <RegulatoryLine text="Extraktionen håller sig till det patienten själv skrivit — den drar aldrig kliniska slutsatser patienten inte uttryckt (”extrahera” förblir extraktion). Alternativet i dag är att hela trådar klistras in oredigerade, för att sammanfattning upplevs som mer risk än copy-paste." />
    </div>
  );
}
