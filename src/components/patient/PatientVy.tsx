"use client";

import { useState } from "react";
import { patientAvId } from "@/data/patients";
import { useStore } from "@/lib/store";
import type { Anteckning } from "@/lib/types";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { RegulatoryLine } from "@/components/ui/RegulatoryLine";
import { StateBadge } from "@/components/ui/StateBadge";

/**
 * Patientvyn: kronologisk tidslinje av redan dokumenterade händelser
 * (aggregering, ingen tolkning av mönstret), anteckningar med dubbel
 * målgrupp och klona-anteckning-funktionen.
 */
export function PatientVy({ patientId }: { patientId: string }) {
  const { journal, klonadeUtkast, klonaAnteckning, idag } = useStore();
  const patient = patientAvId(patientId);

  const journalRader = journal.filter((j) => j.patientId === patientId);
  const utkast = klonadeUtkast[patientId] ?? [];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">
            {patient.namn}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {patient.alder} år · {patient.personnummer}
            {patient.yrke && <> · {patient.yrke}</>}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {patient.kroniskaDiagnoser.map((d) => (
              <span
                key={d}
                className="rounded-full border border-line bg-card px-2.5 py-0.5 text-xs text-ink-2"
              >
                {d}
              </span>
            ))}
            {patient.kommunikation && (
              <span
                className="rounded-full border border-brand-line bg-brand-soft px-2.5 py-0.5 text-xs text-brand-2"
                title="Flagga satt av personal — systemet läser den bara"
              >
                Korrespondens: {patient.kommunikation.kanal === "brev" ? "brev" : patient.kommunikation.kanal} · {patient.kommunikation.flagga}
              </span>
            )}
          </div>
        </div>
        <EvidencePopover feature="clone_note" align="right" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-6">
          {/* Anteckningar med dubbel målgrupp */}
          {patient.anteckningar.length > 0 && (
            <section>
              <h2 className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Anteckningar
              </h2>
              <div className="mt-2 space-y-3">
                {patient.anteckningar.map((a) => (
                  <AnteckningKort
                    key={a.id}
                    anteckning={a}
                    onKlona={() =>
                      klonaAnteckning(patientId, a.rubrik, a.klinisk)
                    }
                  />
                ))}
              </div>
            </section>
          )}

          {/* Klonade utkast */}
          {utkast.length > 0 && (
            <section>
              <h2 className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Nya utkast
              </h2>
              <div className="mt-2 space-y-3">
                {utkast.map((u, i) => (
                  <div
                    key={`${u.rubrik}-${i}`}
                    className="rounded-[13px] border border-unverified-line bg-card p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-ink">
                        {u.rubrik} — {u.datum}
                      </p>
                      <StateBadge
                        state="utkast"
                        labelDraft="Utkast · klonad med dagens datum"
                      />
                    </div>
                    <textarea
                      defaultValue={u.text}
                      rows={4}
                      className="mt-2 w-full rounded-[10px] border border-line bg-canvas p-3 text-sm leading-relaxed text-ink outline-none focus:border-brand-line"
                    />
                    <p className="mt-1.5 text-xs text-muted">
                      Förifyllt med den gamla anteckningen och dagens datum —
                      markören överst, redo att redigera. Signeras som vanligt.
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Journalrader från dagens bekräftade handlingar */}
          {journalRader.length > 0 && (
            <section>
              <h2 className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Journalfört idag ({idag})
              </h2>
              <ul className="mt-2 space-y-2">
                {journalRader.map((j) => (
                  <li
                    key={j.id}
                    className="flex items-start gap-2 rounded-[13px] border border-brand-line bg-brand-soft/40 px-4 py-3 text-sm leading-relaxed text-ink-2"
                  >
                    <svg width="12" height="12" viewBox="0 0 10 10" className="mt-1 shrink-0 text-verified" aria-hidden>
                      <path
                        d="M1.5 5.5 4 8l4.5-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {j.text}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tidslinje */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Tidslinje — redan dokumenterade händelser
              </h2>
            </div>
            <ol className="mt-2 space-y-0">
              {patient.besokshistorik.map((b, i) => (
                <li key={`${b.datum}-${i}`} className="relative pb-4 pl-6">
                  {i < patient.besokshistorik.length - 1 && (
                    <span className="absolute left-[5px] top-4 h-full w-px bg-line" aria-hidden />
                  )}
                  <span className="absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-brand-2 bg-card" aria-hidden />
                  <p className="text-xs text-muted">
                    {b.datum} · {b.typ}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-2">
                    {b.anteckning}
                  </p>
                </li>
              ))}
            </ol>
            <p className="text-xs italic text-faint">
              Kronologisk aggregering av befintliga journaluppgifter — systemet
              gör ingenting av mönstret; det läser läkaren.
            </p>
          </section>
        </div>

        {/* Läkemedel */}
        <aside>
          <h2 className="text-[11px] font-semibold uppercase tracking-wide text-muted">
            Aktuella läkemedel
          </h2>
          <ul className="mt-2 space-y-2">
            {patient.aktivaLakemedel.map((l) => (
              <li
                key={l.namn}
                className="rounded-[13px] border border-line bg-card p-3"
              >
                <p className="text-sm font-medium text-ink">{l.namn}</p>
                <p className="text-xs text-muted">
                  {l.dosering}
                  {l.narkotikaklassat && (
                    <span className="ml-1.5 rounded bg-danger-soft px-1.5 py-0.5 text-[10px] font-medium text-danger">
                      NARK
                    </span>
                  )}
                </p>
                <p className="mt-1 text-[11px] text-faint">
                  Senast uttag: {l.hamtningar[l.hamtningar.length - 1]}
                </p>
              </li>
            ))}
            {patient.aktivaLakemedel.length === 0 && (
              <li className="text-xs text-muted">Inga aktuella läkemedel.</li>
            )}
          </ul>
        </aside>
      </div>
    </div>
  );
}

/**
 * En anteckning, två vyer beräknade ur samma källa: läkarvyn exakt som
 * skriven (kort, förkortningar bevarade) och patientvyn i klarspråk för
 * 1177 — med egen granskning och egen AI-märkning (transparenskravet).
 */
function AnteckningKort({
  anteckning,
  onKlona,
}: {
  anteckning: Anteckning;
  onKlona: () => void;
}) {
  const [vy, setVy] = useState<"lakare" | "patient">("lakare");
  const [patientGodkand, setPatientGodkand] = useState(false);
  const [klonad, setKlonad] = useState(false);

  return (
    <div className="rounded-[13px] border border-line bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-ink">
          {anteckning.rubrik} — {anteckning.datum}
        </p>
        <div className="flex items-center gap-2">
          {anteckning.patientvanlig && (
            <div className="flex rounded-full border border-line p-0.5">
              <button
                type="button"
                onClick={() => setVy("lakare")}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                  vy === "lakare" ? "bg-brand text-white" : "text-muted"
                }`}
              >
                Läkarvy
              </button>
              <button
                type="button"
                onClick={() => setVy("patient")}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                  vy === "patient" ? "bg-brand text-white" : "text-muted"
                }`}
              >
                Patientvy (1177)
              </button>
            </div>
          )}
          {klonad ? (
            <span className="text-[11px] text-verified-2">Klonad ✓ — se Nya utkast</span>
          ) : (
            <button
              type="button"
              onClick={() => {
                onKlona();
                setKlonad(true);
              }}
              className="rounded-[10px] border border-line px-2.5 py-1 text-[11px] font-medium text-ink-2 transition-colors hover:border-brand-line hover:text-brand"
              title="Skapa nytt utkast förifyllt med denna anteckning och dagens datum"
            >
              Duplicera med dagens datum
            </button>
          )}
        </div>
      </div>

      {vy === "lakare" ? (
        <>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            {anteckning.klinisk}
          </p>
          <p className="mt-2 text-[11px] text-faint">
            Läkarens egen text — exakt som skriven, aldrig omskriven av
            systemet.
          </p>
        </>
      ) : (
        <>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            {anteckning.patientvanlig}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StateBadge
              state={patientGodkand ? "bekraftad" : "utkast"}
              labelDraft="AI-genererad klarspråksversion · ej granskad"
              labelConfirmed="Klarspråksversion granskad · frisläppt till 1177"
            />
            {!patientGodkand && (
              <button
                type="button"
                onClick={() => setPatientGodkand(true)}
                className="rounded-[10px] bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-2"
              >
                Granska klart och släpp till 1177
              </button>
            )}
            <span className="ml-auto">
              <EvidencePopover feature="dual_note" />
            </span>
          </div>
          <RegulatoryLine text="Klarspråksversionen ärver aldrig originalets signering — den granskas separat och märks som AI-genererad för patienten (transparenskravet i art. 50). Läkarens kliniska text lämnas orörd." />
        </>
      )}
    </div>
  );
}
