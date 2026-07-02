"use client";

import { useState } from "react";
import { BEVAKNINGAR } from "@/data/bevakningar";
import { patientAvId } from "@/data/patients";
import { bevakningStatus } from "@/lib/rules";
import { useStore } from "@/lib/store";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { RegulatoryLine } from "@/components/ui/RegulatoryLine";

/**
 * Bevakningen: alla utgående remisser och beställningar, matchade mot svar
 * och jämförda med regionens publicerade svarstidsnorm. En datumjämförelse —
 * ingen post-it, inget minne, ingen bedömning av innehåll.
 */
export function BevakningVy() {
  const { idag } = useStore();
  const [paminda, setPaminda] = useState<Set<string>>(new Set());

  const rader = BEVAKNINGAR.map((b) => ({ b, status: bevakningStatus(b, idag) })).sort(
    (x, y) => {
      const ordning = { forsenad: 0, vantar: 1, besvarad: 2 } as const;
      const o = ordning[x.status.status] - ordning[y.status.status];
      if (o !== 0) return o;
      return x.b.skickad.localeCompare(y.b.skickad);
    },
  );

  const forsenade = rader.filter((r) => r.status.status === "forsenad").length;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Bevakning</h1>
          <p className="mt-1 text-sm text-muted">
            {rader.length} utgående beställningar under bevakning ·{" "}
            {forsenade > 0 ? (
              <span className="font-medium text-unverified">
                {forsenade} över regionens svarstidsnorm
              </span>
            ) : (
              "inga över norm"
            )}
          </p>
        </div>
        <EvidencePopover feature="bevakning" align="right" />
      </div>

      <div className="mt-5 overflow-hidden rounded-[18px] border border-line bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-[11px] uppercase tracking-wide text-muted">
              <th className="px-5 py-3 font-semibold">Patient</th>
              <th className="px-3 py-3 font-semibold">Avser</th>
              <th className="px-3 py-3 font-semibold">Mottagare</th>
              <th className="px-3 py-3 font-semibold">Skickad</th>
              <th className="px-3 py-3 font-semibold">Norm</th>
              <th className="px-3 py-3 font-semibold">Status</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {rader.map(({ b, status }) => {
              const patient = patientAvId(b.patientId);
              return (
                <tr key={b.id} className="border-b border-line-2 last:border-b-0">
                  <td className="px-5 py-3">
                    <span className="block font-medium text-ink">{patient.namn}</span>
                    <span className="text-[11px] text-faint">{patient.personnummer}</span>
                  </td>
                  <td className="px-3 py-3 text-ink-2">{b.avser}</td>
                  <td className="px-3 py-3 text-xs text-muted">{b.till}</td>
                  <td className="px-3 py-3 text-xs text-muted">{b.skickad}</td>
                  <td className="px-3 py-3 text-xs text-muted">{b.svarstidsnormDagar} dagar</td>
                  <td className="px-3 py-3">
                    {status.status === "besvarad" && (
                      <span className="inline-flex rounded-full bg-verified-soft px-2.5 py-0.5 text-xs font-medium text-verified">
                        Besvarad · {status.dagarTillSvar} dagar
                      </span>
                    )}
                    {status.status === "vantar" && (
                      <span className="inline-flex rounded-full bg-line-2 px-2.5 py-0.5 text-xs font-medium text-ink-2">
                        Väntar · {status.dagarKvar} dagar kvar
                      </span>
                    )}
                    {status.status === "forsenad" && (
                      <span className="inline-flex rounded-full bg-unverified-soft px-2.5 py-0.5 text-xs font-medium text-unverified">
                        {status.dagarForsenad} dagar över norm
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right">
                    {status.status === "forsenad" &&
                      (paminda.has(b.id) ? (
                        <span className="text-xs text-verified-2">Påminnelse skickad ✓</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setPaminda((p) => new Set([...p, b.id]))
                          }
                          className="rounded-[10px] border border-brand px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-soft"
                        >
                          Skicka påminnelse
                        </button>
                      ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <RegulatoryLine text="Listan rangordnar efter datum mot regionens publicerade svarstidsnorm — aldrig efter klinisk allvarlighet. Allt försenat syns i samma lista; vilken patient som är mest brådskande avgör läkaren, inte systemet." />
    </div>
  );
}
