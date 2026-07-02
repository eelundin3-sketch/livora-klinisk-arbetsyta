"use client";

import { useState } from "react";
import type { Flagga } from "@/lib/types";

const STIL: Record<
  Flagga,
  { etikett: string; klass: string; punkt: string }
> = {
  normal: {
    etikett: "Normal",
    klass: "bg-line-2 text-ink-2",
    punkt: "bg-faint",
  },
  avvikande_vantat: {
    etikett: "Avvikande · väntat",
    klass: "bg-unverified-soft text-unverified",
    punkt: "bg-unverified",
  },
  avvikande_krav_bedomning: {
    etikett: "Kräver bedömning",
    klass: "bg-danger-soft text-danger",
    punkt: "bg-danger",
  },
};

/**
 * Färgkodad flagga istället för asterisk — skillnaden mellan "tekniskt
 * utanför referensintervallet" och "kräver att du faktiskt gör något".
 *
 * Klicket visar regelspåret: labbets egen flagga plus deterministiska
 * regler mot journalens redan dokumenterade fakta. Visa räkningen, göm
 * den inte — flaggan är aldrig en AI-bedömning av patienten.
 */
export function FlagBadge({
  flagga,
  motivering,
}: {
  flagga: Flagga;
  motivering?: string[];
}) {
  const [oppen, setOppen] = useState(false);
  const s = STIL[flagga];
  return (
    <span className="relative inline-flex">
      {/* span med role="button": flaggan ligger inne i kölistans radknapp
          och en <button> får inte nästlas i en annan <button>. */}
      <span
        role="button"
        tabIndex={motivering?.length ? 0 : -1}
        onClick={(e) => {
          e.stopPropagation();
          if (motivering?.length) setOppen((o) => !o);
        }}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && motivering?.length) {
            e.preventDefault();
            e.stopPropagation();
            setOppen((o) => !o);
          }
        }}
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${s.klass} ${motivering?.length ? "cursor-pointer" : "cursor-default"}`}
        title={motivering?.length ? "Varför flaggat?" : undefined}
      >
        <span className={`size-1.5 rounded-full ${s.punkt}`} aria-hidden />
        {s.etikett}
      </span>
      {oppen && motivering && (
        <span
          className="absolute left-0 top-full z-30 mt-1.5 block w-72 rounded-[13px] border border-line bg-card p-3 text-left shadow-md"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted">
            Varför flaggat — regelspår, ingen AI-bedömning
          </span>
          {motivering.map((rad) => (
            <span
              key={rad}
              className="mt-1 block text-xs leading-relaxed text-ink-2"
            >
              · {rad}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
