"use client";

import { useState } from "react";
import { patientAvId } from "@/data/patients";
import { gapKontroll, uttagsmonster, UTTAGSGAP_TROSKEL_DAGAR } from "@/lib/rules";
import { useStore } from "@/lib/store";
import type { ReceptArende } from "@/lib/types";
import { EvidencePopover } from "@/components/ui/EvidencePopover";
import { RegulatoryLine } from "@/components/ui/RegulatoryLine";

/**
 * Receptförnyelse med gap-kontroll: deterministisk, förklarbar affärslogik —
 * bara datumaritmetik. Räkningen visas alltid; läkare är skeptiska till
 * svarta lådor, och logiken ska kunna verifieras med egna ögon.
 *
 * Systemet för-stegar aldrig förnyelsen. Läkaren fattar beslutet;
 * systemet verkställer efteråt.
 */
export function ReceptPanel({ arende }: { arende: ReceptArende }) {
  const { idag, markeraKlar, skrivJournalRad, skickaMeddelande } = useStore();
  const patient = patientAvId(arende.patientId);
  const [visaMotivering, setVisaMotivering] = useState(false);
  const [motivering, setMotivering] = useState("");

  const lakemedel = patient.aktivaLakemedel.find(
    (l) => l.namn === arende.lakemedelNamn,
  );
  if (!lakemedel) return null;

  const gap = gapKontroll(lakemedel, idag);
  const monster = uttagsmonster(lakemedel);
  const flaggad = gap.status === "gap" || monster.status === "tidiga_uttag";

  const fornya = (kommentar?: string) => {
    skrivJournalRad(
      arende.patientId,
      `Recept förnyat: ${lakemedel.namn}, ${lakemedel.dosering}.${kommentar ? ` ${kommentar}` : ""}`,
    );
    skickaMeddelande(
      arende.patientId,
      "1177",
      `Ditt recept på ${lakemedel.namn} är förnyat och finns på valfritt apotek.`,
    );
    markeraKlar(arende.id, "Recept förnyat");
  };

  const bokaBesok = () => {
    skrivJournalRad(
      arende.patientId,
      `Receptförnyelse ${lakemedel.namn}: besök krävs före förnyelse (uttag saknas sedan ${gap.status === "gap" ? gap.forvantadNasta : ""}). Kallelse skickad.`,
    );
    skickaMeddelande(
      arende.patientId,
      "1177",
      `Innan vi förnyar ${lakemedel.namn} vill vi träffa dig för en kontroll. Boka gärna tid, eller ring oss.`,
    );
    markeraKlar(arende.id, "Besök bokat före förnyelse");
  };

  const bokaTelefon = () => {
    skrivJournalRad(
      arende.patientId,
      `Receptförnyelse ${lakemedel.namn}: telefonkontakt krävs före förnyelse (upprepade tidiga uttag av narkotikaklassat preparat).`,
    );
    markeraKlar(arende.id, "Telefonkontakt bokad före förnyelse");
  };

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[13px] border border-line bg-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
            Läkemedel
          </p>
          <p className="mt-1 text-sm font-medium text-ink">{lakemedel.namn}</p>
          <p className="text-xs text-ink-2">
            {lakemedel.dosering} · {lakemedel.mangd} per uttag
            {lakemedel.narkotikaklassat && (
              <span className="ml-2 rounded bg-danger-soft px-1.5 py-0.5 text-[11px] font-medium text-danger">
                Narkotikaklassat
              </span>
            )}
          </p>
          <p className="mt-2 text-xs text-muted">{arende.onskemal}</p>
        </div>

        <div className="rounded-[13px] border border-line bg-card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
            Uttagshistorik (Förskrivningskollen, simulerad)
          </p>
          <ul className="mt-1 space-y-0.5 text-xs text-ink-2">
            {lakemedel.hamtningar.map((h) => (
              <li key={h}>· {h}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Räkningen — alltid synlig, aldrig gömd */}
      <div className="mt-4 rounded-[13px] border border-line bg-card p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          Kontroll — så här är det räknat
        </p>
        <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-2">
          <p>
            Senast hämtat <span className="font-medium">{gap.senastHamtat}</span> ·
            ett uttag räcker {lakemedel.dagarsForbrukning} dagar → förväntat
            nästa uttag{" "}
            <span className="font-medium">{gap.forvantadNasta}</span>.
          </p>
          {gap.status === "gap" ? (
            <p className="font-medium text-unverified">
              Idag ({idag}) är {gap.gapDagar} dagar efter förväntat uttag —
              över tröskeln {UTTAGSGAP_TROSKEL_DAGAR} dagar. Patienten verkar
              inte ha tagit läkemedlet på flera månader.
            </p>
          ) : (
            <p className="text-verified-2">
              Uttagen följer doseringen — ingen flagga.
            </p>
          )}
          {monster.status === "tidiga_uttag" && (
            <p className="font-medium text-danger">
              {monster.antalTidiga} av intervallen mellan uttag är kortare än{" "}
              {Math.round(monster.forvantatIntervall * 0.75)} dagar (snitt{" "}
              {monster.snittIntervall} dagar mot förväntade{" "}
              {monster.forvantatIntervall}) — möjlig överanvändning av
              narkotikaklassat preparat.
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {gap.status === "gap" ? (
          <button
            type="button"
            onClick={bokaBesok}
            className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
          >
            Boka besök före förnyelse
          </button>
        ) : monster.status === "tidiga_uttag" ? (
          <button
            type="button"
            onClick={bokaTelefon}
            className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
          >
            Boka telefonkontakt före förnyelse
          </button>
        ) : (
          <button
            type="button"
            onClick={() => fornya()}
            className="rounded-[10px] bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-2"
          >
            Förnya recept
          </button>
        )}

        {flaggad && !visaMotivering && (
          <button
            type="button"
            onClick={() => setVisaMotivering(true)}
            className="text-xs text-muted underline"
          >
            Förnya trots flagga (kräver motivering)
          </button>
        )}
        <span className="ml-auto">
          <EvidencePopover feature="renewal" />
        </span>
      </div>

      {flaggad && visaMotivering && (
        <div className="mt-3 rounded-[13px] border border-line bg-card p-4">
          <p className="text-xs text-ink-2">
            Beslutet är ditt — motivera i journalen varför förnyelse sker trots
            flaggan:
          </p>
          <textarea
            value={motivering}
            onChange={(e) => setMotivering(e.target.value)}
            rows={2}
            placeholder="T.ex. patienten har hämtat på annat sätt, dosering ändrad muntligen …"
            className="mt-2 w-full rounded-[10px] border border-line bg-canvas p-3 text-sm text-ink outline-none placeholder:text-faint focus:border-brand-line"
          />
          <button
            type="button"
            onClick={() => fornya(`Förnyat trots flagga. Motivering: ${motivering}`)}
            disabled={motivering.trim().length < 10}
            className="mt-2 rounded-[10px] border border-brand px-4 py-2 text-sm font-medium text-brand transition-colors enabled:hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-40"
          >
            Förnya med motivering
          </button>
        </div>
      )}

      <RegulatoryLine text="Checklistan är samma som läkaren redan går igenom manuellt — uttagsmönster, besökshistorik, narkotikaklassning. Systemet för-stegar aldrig förnyelsen; beslutet att fortsätta behandlingen fattas av läkaren, systemet verkställer efteråt." />
    </div>
  );
}
