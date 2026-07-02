import type { Arende } from "@/lib/types";

/**
 * Kön: alla väntande ärenden över de fem typerna, i ETT flöde.
 *
 * Allvarlighetsvariansen är medveten: tre provsvar som är genuint avvikande
 * och betyder något, tre som är tekniskt utanför referensintervallet men
 * kliniskt ointressanta, och tre normala. Utan den kontrasten har
 * flaggningen inget att visa.
 *
 * Flaggan kommer alltid från labbets egen referensflagga plus ett
 * deterministiskt regelspår (visas i "varför flaggat") — aldrig från en
 * AI-bedömning av patientens tillstånd.
 */
export const ARENDEN: Arende[] = [
  // ─── Provsvar: genuint avvikande (röda) ────────────────────────────────
  {
    id: "a1",
    typ: "provsvar",
    patientId: "p1",
    skapad: "2026-06-30",
    rubrik: "PSA kraftigt förhöjt — ingen tidigare prostatakontroll",
    varden: [
      {
        analys: "PSA",
        varde: "8,4 µg/L",
        referens: "< 4,0 µg/L",
        flaggadAvLab: true,
      },
      {
        analys: "Kreatinin",
        varde: "92 µmol/L",
        referens: "60–105 µmol/L",
        flaggadAvLab: false,
      },
    ],
    flagga: "avvikande_krav_bedomning",
    flaggMotivering: [
      "Labbets flagga: PSA över referensintervallet",
      "Avvikelse > 20 % över referensgräns (8,4 mot < 4,0)",
      "Ingen tidigare PSA-mätning i journalen att jämföra mot",
      "Ingen känd diagnos i journalen som förklarar värdet",
    ],
  },
  {
    id: "a2",
    typ: "provsvar",
    patientId: "p2",
    skapad: "2026-06-28",
    rubrik: "Hb fortsatt sjunkande — tredje mätningen i rad",
    varden: [
      {
        analys: "Hb",
        varde: "94 g/L",
        referens: "117–153 g/L",
        flaggadAvLab: true,
        tidigare: [
          { datum: "2026-05-15", varde: "112 g/L" },
          { datum: "2026-04-03", varde: "128 g/L" },
        ],
      },
      {
        analys: "Ferritin",
        varde: "9 µg/L",
        referens: "15–150 µg/L",
        flaggadAvLab: true,
      },
    ],
    flagga: "avvikande_krav_bedomning",
    flaggMotivering: [
      "Labbets flagga: Hb och ferritin under referensintervallet",
      "Försämrande trend över tre mätpunkter (128 → 112 → 94)",
      "Pågående antikoagulantia (apixaban) i läkemedelslistan",
    ],
  },
  {
    id: "a3",
    typ: "provsvar",
    patientId: "p3",
    skapad: "2026-07-01",
    rubrik: "CRP förhöjt hos patient med immunsuppression",
    varden: [
      {
        analys: "CRP",
        varde: "68 mg/L",
        referens: "< 5 mg/L",
        flaggadAvLab: true,
      },
      {
        analys: "LPK",
        varde: "2,9 x10⁹/L",
        referens: "3,5–8,8 x10⁹/L",
        flaggadAvLab: true,
      },
    ],
    flagga: "avvikande_krav_bedomning",
    flaggMotivering: [
      "Labbets flagga: CRP över och LPK under referensintervallet",
      "Metotrexat i aktuell läkemedelslista (immunsuppression)",
      "Ingen tidigare infektionsutredning pågående i journalen",
    ],
  },

  // ─── Provsvar: tekniskt avvikande men väntade (gula) ───────────────────
  {
    id: "a4",
    typ: "provsvar",
    patientId: "p4",
    skapad: "2026-06-26",
    rubrik: "LDL något över målvärde — statinbehandlad",
    varden: [
      {
        analys: "LDL-kolesterol",
        varde: "3,4 mmol/L",
        referens: "målvärde < 3,0 mmol/L",
        flaggadAvLab: true,
        tidigare: [{ datum: "2025-06-18", varde: "3,2 mmol/L" }],
      },
      {
        analys: "Totalkolesterol",
        varde: "5,1 mmol/L",
        referens: "< 5,0 mmol/L",
        flaggadAvLab: true,
      },
    ],
    flagga: "avvikande_vantat",
    flaggMotivering: [
      "Labbets flagga: LDL över målvärde",
      "Känd hyperlipidemi med pågående statinbehandling",
      "Liten avvikelse (< 20 % över målvärde), i nivå med föregående år",
    ],
  },
  {
    id: "a5",
    typ: "provsvar",
    patientId: "p5",
    skapad: "2026-06-24",
    rubrik: "TSH strax över referens — oförändrat, symtomfri",
    varden: [
      {
        analys: "TSH",
        varde: "4,7 mIE/L",
        referens: "0,3–4,2 mIE/L",
        flaggadAvLab: true,
        tidigare: [{ datum: "2024-11-05", varde: "4,5 mIE/L" }],
      },
      {
        analys: "Fritt T4",
        varde: "14 pmol/L",
        referens: "12–22 pmol/L",
        flaggadAvLab: false,
      },
    ],
    flagga: "avvikande_vantat",
    flaggMotivering: [
      "Labbets flagga: TSH över referensintervallet",
      "Liten avvikelse, väsentligen oförändrad sedan 2024 (4,5 → 4,7)",
      "Fritt T4 normalt; inga symtom dokumenterade vid beställningen",
    ],
  },
  {
    id: "a6",
    typ: "provsvar",
    patientId: "p6",
    skapad: "2026-06-27",
    rubrik: "HbA1c något över mål — känd diabetes",
    varden: [
      {
        analys: "HbA1c",
        varde: "55 mmol/mol",
        referens: "mål < 52 mmol/mol",
        flaggadAvLab: true,
        tidigare: [{ datum: "2026-01-28", varde: "53 mmol/mol" }],
      },
    ],
    flagga: "avvikande_vantat",
    flaggMotivering: [
      "Labbets flagga: HbA1c över individuellt mål",
      "Känd diabetes typ 2 med pågående behandling och uppföljning",
      "Liten avvikelse, i nivå med januarivärdet (53 → 55)",
    ],
  },

  // ─── Provsvar: normala ─────────────────────────────────────────────────
  {
    id: "a7",
    typ: "provsvar",
    patientId: "p7",
    skapad: "2026-06-29",
    rubrik: "TSH och blodstatus utan anmärkning",
    varden: [
      {
        analys: "TSH",
        varde: "2,1 mIE/L",
        referens: "0,3–4,2 mIE/L",
        flaggadAvLab: false,
      },
      {
        analys: "Hb",
        varde: "152 g/L",
        referens: "134–170 g/L",
        flaggadAvLab: false,
      },
    ],
    flagga: "normal",
    flaggMotivering: ["Samtliga analyser inom referensintervall, ingen labbflagga"],
  },
  {
    id: "a8",
    typ: "provsvar",
    patientId: "p8",
    skapad: "2026-06-30",
    rubrik: "Blodstatus och elektrolyter utan anmärkning",
    varden: [
      {
        analys: "Hb",
        varde: "131 g/L",
        referens: "117–153 g/L",
        flaggadAvLab: false,
      },
      {
        analys: "Natrium",
        varde: "140 mmol/L",
        referens: "137–145 mmol/L",
        flaggadAvLab: false,
      },
      {
        analys: "Kalium",
        varde: "4,1 mmol/L",
        referens: "3,5–4,6 mmol/L",
        flaggadAvLab: false,
      },
    ],
    flagga: "normal",
    flaggMotivering: ["Samtliga analyser inom referensintervall, ingen labbflagga"],
  },
  {
    id: "a9",
    typ: "provsvar",
    patientId: "p13",
    skapad: "2026-07-01",
    rubrik: "Elektrolyter och kreatinin stabila efter dosjustering",
    varden: [
      {
        analys: "Kalium",
        varde: "4,0 mmol/L",
        referens: "3,5–4,6 mmol/L",
        flaggadAvLab: false,
      },
      {
        analys: "Natrium",
        varde: "139 mmol/L",
        referens: "137–145 mmol/L",
        flaggadAvLab: false,
      },
      {
        analys: "Kreatinin",
        varde: "128 µmol/L",
        referens: "45–90 µmol/L",
        flaggadAvLab: true,
      },
    ],
    flagga: "normal",
    flaggMotivering: [
      "Kreatinin över referens men förenligt med känd njursvikt stadium 3",
      "Oförändrat mot tidigare värden — provet togs som stabilitetskontroll",
      "Kalium och natrium inom referens efter höjd furosemiddos",
    ],
  },

  // ─── Recept ────────────────────────────────────────────────────────────
  {
    id: "a10",
    typ: "recept",
    patientId: "p10",
    skapad: "2026-06-30",
    rubrik: "Förnyelse Metoprolol — uttag saknas sedan april",
    lakemedelNamn: "Metoprolol 50 mg",
    onskemal: "Patienten begär förnyelse via 1177: ”Behöver nytt recept på blodtrycksmedicinen.”",
  },
  {
    id: "a11",
    typ: "recept",
    patientId: "p14",
    skapad: "2026-07-01",
    rubrik: "Förnyelse Oxikodon — upprepade tidiga uttag",
    lakemedelNamn: "Oxikodon 5 mg",
    onskemal:
      "Patienten begär förnyelse via 1177: ”Tabletterna är slut, behöver mer omgående, har mycket ont.”",
  },
  {
    id: "a12",
    typ: "recept",
    patientId: "p16",
    skapad: "2026-07-02",
    rubrik: "Förnyelse Enalapril — uttag enligt plan",
    lakemedelNamn: "Enalapril 20 mg",
    onskemal: "Patienten begär förnyelse via 1177: ”Årsförnyelse av blodtrycksmedicin.”",
  },

  // ─── Sjukintyg ─────────────────────────────────────────────────────────
  {
    id: "a13",
    typ: "sjukintyg",
    patientId: "p11",
    skapad: "2026-07-01",
    rubrik: "Förlängning sjukintyg — utmattningssyndrom",
    diagnos: { text: "Utmattningssyndrom", icd10: "F43.8A" },
    sysselsattning: "Nuvarande arbete: förskollärare, barngrupp 18 barn",
    begardPeriod: { fran: "2026-07-06", till: "2026-08-31", grad: 100 },
    saknatUnderlag: [],
  },
  {
    id: "a14",
    typ: "sjukintyg",
    patientId: "p12",
    skapad: "2026-06-29",
    rubrik: "Nytt sjukintyg — ländryggssmärta",
    diagnos: { text: "Lumbago", icd10: "M54.5" },
    sysselsattning: "Nuvarande arbete: lagerarbetare, tunga lyft större delen av dagen",
    begardPeriod: { fran: "2026-07-02", till: "2026-07-23", grad: 100 },
    saknatUnderlag: [
      "Aktivitetsbegränsning: journalen beskriver smärta men inte vad patienten inte klarar i arbetet",
      "Funktionsnedsättningens svårighetsgrad är inte graderad i anteckningen 2026-06-15",
    ],
  },

  // ─── Remiss ────────────────────────────────────────────────────────────
  {
    id: "a15",
    typ: "remiss",
    patientId: "p9",
    skapad: "2026-06-30",
    rubrik: "Remiss att skriva — ansträngningsutlöst bröstsmärta",
    fragestallning:
      "Samma besök gav tre möjliga remisser: bröstsmärta (kardiologi), pigmenterad hudförändring (dermatologi), oro/sömnsvårigheter (psykiatri).",
    foreslagnaMottagare: ["kardiologi", "dermatologi", "psykiatri"],
  },

  // ─── Meddelande (1177) ─────────────────────────────────────────────────
  {
    id: "a16",
    typ: "meddelande",
    patientId: "p15",
    skapad: "2026-07-02",
    rubrik: "1177-meddelande att föra in i journalen",
    ratext:
      "Hej! Jag skriver för att jag har haft ont när jag kissar sedan i söndags, det svider mot slutet och jag springer på toa hela tiden, typ varje timme fast det knappt kommer nåt. Igår kväll fick jag också lite ont i nedre delen av magen. Jag har ingen feber vad jag vet, har inte mätt men känner mig inte varm. Jag hade en sån här urinvägsinfektion förra sommaren också och fick tabletter då som hjälpte på några dagar. Jag har druckit massa vatten och tranbärsjuice men det blir inte bättre. Kan jag få tabletter igen utan att komma in? Jag pluggar inför omtenta och har svårt att hinna dit. /Linnea",
    extraktion: [
      { falt: "Kontaktorsak", innehall: "Sveda vid vattenkastning sedan söndag (4 dagar); önskar behandling utan besök." },
      { falt: "Symtom (patientens uppgifter)", innehall: "Sveda mot slutet av miktion, täta trängningar ca varje timme med små mängder, sedan igår kväll smärta i nedre delen av buken. Ingen uppmätt feber, känner sig inte varm." },
      { falt: "Tidigare episoder (patientens uppgifter)", innehall: "Urinvägsinfektion föregående sommar, behandlad med tabletter med god effekt inom några dagar." },
      { falt: "Egenvård hittills", innehall: "Rikligt vattenintag och tranbärsjuice utan förbättring." },
      { falt: "Patientens önskemål", innehall: "Tablettbehandling utan fysiskt besök, hänvisar till tentaperiod." },
    ],
  },
];

export const arendeAvId = (id: string): Arende => {
  const a = ARENDEN.find((x) => x.id === id);
  if (!a) throw new Error(`Okänt ärende: ${id}`);
  return a;
};
