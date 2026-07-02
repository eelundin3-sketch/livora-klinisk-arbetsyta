import type { Bevakning } from "@/lib/types";

/**
 * Utgående remisser och beställningar under bevakning.
 *
 * Statusen räknas ENBART mot regionens publicerade svarstidsnorm — en
 * datumjämförelse, ingen bedömning av innehåll. Allt försenat hamnar i
 * samma lista; vad som är brådskande i den avgör klinikern.
 */
export const BEVAKNINGAR: Bevakning[] = [
  {
    id: "b1",
    patientId: "p2",
    typ: "remiss",
    till: "Gastroenterologimottagningen, länssjukhuset",
    avser: "Gastroskopi — utredning av sjunkande Hb under pågående antikoagulantia",
    skickad: "2026-05-12",
    svarstidsnormDagar: 30,
  },
  {
    id: "b2",
    patientId: "p10",
    typ: "remiss",
    till: "Kardiologmottagningen, länssjukhuset",
    avser: "Arbetsprov — känd ischemisk hjärtsjukdom, ändrad ansträngningstolerans",
    skickad: "2026-04-20",
    svarstidsnormDagar: 45,
  },
  {
    id: "b3",
    patientId: "p11",
    typ: "remiss",
    till: "Psykiatrisk öppenvårdsmottagning",
    avser: "Bedömning — utmattningssyndrom med kvarstående kognitiva symtom",
    skickad: "2026-06-18",
    svarstidsnormDagar: 30,
  },
  {
    id: "b4",
    patientId: "p6",
    typ: "labborder",
    avser: "Ögonbottenfotografering — rutinscreening diabetes",
    till: "Ögonmottagningen",
    skickad: "2026-06-01",
    svarstidsnormDagar: 60,
  },
  {
    id: "b5",
    patientId: "p13",
    typ: "labborder",
    till: "Röntgenavdelningen",
    avser: "Slätröntgen vänster höft — artrosbedömning",
    skickad: "2026-05-28",
    svarstidsnormDagar: 21,
    besvarad: "2026-06-10",
  },
];
