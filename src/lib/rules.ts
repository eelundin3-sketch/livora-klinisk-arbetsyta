/**
 * Ren, deterministisk regellogik — bara datumaritmetik och trösklar.
 * Ingen modell, ingen träningsdata. Varje flagga kan förklaras med de
 * faktiska datumen, och UI:t visar alltid uträkningen ("visa räkningen,
 * göm den inte").
 */

import type { Bevakning, Lakemedel } from "./types";

const MS_PER_DAG = 24 * 60 * 60 * 1000;

export function dagarMellan(fran: string, till: string): number {
  return Math.round(
    (new Date(till).getTime() - new Date(fran).getTime()) / MS_PER_DAG,
  );
}

export function plusDagar(datum: string, dagar: number): string {
  // Ren UTC-aritmetik — lokal tid + sommartid får aldrig förskjuta datumet.
  const d = new Date(datum);
  d.setUTCDate(d.getUTCDate() + dagar);
  return d.toISOString().slice(0, 10);
}

/** Tröskel: så många dagar efter förväntat uttag innan förnyelse kräver besök. */
export const UTTAGSGAP_TROSKEL_DAGAR = 60;

/** Tidiga uttag räknas som överuttag om intervallet är kortare än så här stor andel av förbrukningstiden. */
export const TIDIGT_UTTAG_ANDEL = 0.75;

export type GapKontroll =
  | { status: "ok"; senastHamtat: string; forvantadNasta: string }
  | {
      status: "gap";
      senastHamtat: string;
      forvantadNasta: string;
      gapDagar: number;
    };

/**
 * Gap-kontrollen: har patienten slutat hämta ut?
 * förväntat nästa uttag = senast hämtat + dagars förbrukning.
 * Om idag ligger mer än tröskeln efter det → flagga för besök före förnyelse.
 */
export function gapKontroll(l: Lakemedel, idag: string): GapKontroll {
  const senastHamtat = l.hamtningar[l.hamtningar.length - 1];
  const forvantadNasta = plusDagar(senastHamtat, l.dagarsForbrukning);
  const gapDagar = dagarMellan(forvantadNasta, idag);
  if (gapDagar > UTTAGSGAP_TROSKEL_DAGAR) {
    return { status: "gap", senastHamtat, forvantadNasta, gapDagar };
  }
  return { status: "ok", senastHamtat, forvantadNasta };
}

export type UttagsmonsterKontroll =
  | { status: "ok"; snittIntervall: number | null }
  | {
      status: "tidiga_uttag";
      snittIntervall: number;
      forvantatIntervall: number;
      antalTidiga: number;
    };

/**
 * Överuttagskontrollen för narkotikaklassade preparat: hämtar patienten
 * ut tätare än doseringen medger, upprepat?
 */
export function uttagsmonster(l: Lakemedel): UttagsmonsterKontroll {
  if (l.hamtningar.length < 2) return { status: "ok", snittIntervall: null };
  const intervall: number[] = [];
  for (let i = 1; i < l.hamtningar.length; i++) {
    intervall.push(dagarMellan(l.hamtningar[i - 1], l.hamtningar[i]));
  }
  const snitt = intervall.reduce((a, b) => a + b, 0) / intervall.length;
  const grans = l.dagarsForbrukning * TIDIGT_UTTAG_ANDEL;
  const tidiga = intervall.filter((d) => d < grans).length;
  if (l.narkotikaklassat && tidiga >= 2) {
    return {
      status: "tidiga_uttag",
      snittIntervall: Math.round(snitt),
      forvantatIntervall: l.dagarsForbrukning,
      antalTidiga: tidiga,
    };
  }
  return { status: "ok", snittIntervall: Math.round(snitt) };
}

export type BevakningStatus =
  | { status: "besvarad"; dagarTillSvar: number }
  | { status: "vantar"; dagarKvar: number; deadline: string }
  | { status: "forsenad"; dagarForsenad: number; deadline: string };

/**
 * Bevakningen jämför bara datum mot regionens publicerade svarstidsnorm.
 * Den rangordnar aldrig efter klinisk allvarlighet — vad som är brådskande
 * i listan avgör klinikern.
 */
export function bevakningStatus(b: Bevakning, idag: string): BevakningStatus {
  if (b.besvarad) {
    return { status: "besvarad", dagarTillSvar: dagarMellan(b.skickad, b.besvarad) };
  }
  const deadline = plusDagar(b.skickad, b.svarstidsnormDagar);
  const over = dagarMellan(deadline, idag);
  if (over > 0) return { status: "forsenad", dagarForsenad: over, deadline };
  return { status: "vantar", dagarKvar: -over, deadline };
}

/** Hur länge ett ärende väntat, för kölistans ålderskolumn. */
export function arendeAlderDagar(skapad: string, idag: string): number {
  return Math.max(0, dagarMellan(skapad, idag));
}

const FLAGG_ORDNING = { avvikande_krav_bedomning: 0, avvikande_vantat: 1, normal: 2 } as const;

/**
 * Kösortering: flaggnivå (labbflagga + regel) fallande, sedan ålder fallande.
 * Ärenden utan flagga sorteras som "normal".
 */
export function koSortering(
  a: { flagga?: keyof typeof FLAGG_ORDNING; skapad: string },
  b: { flagga?: keyof typeof FLAGG_ORDNING; skapad: string },
): number {
  const fa = FLAGG_ORDNING[a.flagga ?? "normal"];
  const fb = FLAGG_ORDNING[b.flagga ?? "normal"];
  if (fa !== fb) return fa - fb;
  return a.skapad.localeCompare(b.skapad); // äldst först
}
