"use client";

import { useState } from "react";
import { EVIDENS } from "@/data/evidence";
import type { FeatureKey } from "@/lib/types";

/**
 * "Grundat i intervju" — evidenslagret. Varje funktion i demot kan visa de
 * ordagranna citat ur de 31 intervjuerna som motiverar att den finns.
 */
export function EvidencePopover({
  feature,
  align = "left",
}: {
  feature: FeatureKey;
  /** "right" när knappen sitter nära högerkanten, så att panelen inte hamnar utanför skärmen. */
  align?: "left" | "right";
}) {
  const [oppen, setOppen] = useState(false);
  const citat = EVIDENS[feature] ?? [];
  if (citat.length === 0) return null;

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOppen((o) => !o);
        }}
        className="inline-flex items-center gap-1 rounded-full border border-brand-line bg-brand-soft/60 px-2 py-0.5 text-[11px] font-medium text-brand-2 transition-colors hover:bg-brand-soft"
      >
        <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
          <path
            d="M4.8 2.5c-1.6.5-2.6 1.8-2.6 3.6 0 1.9 1.2 3.1 2.7 3.1 1.1 0 1.9-.8 1.9-1.9 0-1-.7-1.8-1.7-1.8-.2 0-.4 0-.5.1.2-1 .9-1.9 2-2.3l-.9-1.3-.9.5Z"
            fill="currentColor"
          />
        </svg>
        Grundat i intervju · {citat.length}
      </button>
      {oppen && (
        <span
          className={`absolute ${align === "right" ? "right-0" : "left-0"} top-full z-40 mt-1.5 block w-96 max-w-[85vw] rounded-[13px] border border-line bg-card p-4 text-left shadow-md`}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-muted">
            Ordagrant ur intervjuerna
          </span>
          <span className="block max-h-72 space-y-3 overflow-y-auto">
            {citat.map((c) => (
              <span key={c.text.slice(0, 40)} className="block">
                <span className="block font-display text-[13px] leading-relaxed text-ink">
                  ”{c.text}”
                </span>
                <span className="mt-1 block text-xs text-muted">
                  — {c.person}, {c.roll}
                  {c.kontext ? ` · ${c.kontext}` : ""}
                </span>
              </span>
            ))}
          </span>
        </span>
      )}
    </span>
  );
}
