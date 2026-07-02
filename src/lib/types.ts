/**
 * Domändefinitioner för Livora-demot.
 *
 * All data är syntetisk och deterministisk — seedad i src/data/, aldrig
 * genererad vid körning. Samma demo två gånger i rad ger samma resultat.
 */

export type ArendeTyp =
  | "recept"
  | "provsvar"
  | "sjukintyg"
  | "remiss"
  | "meddelande";

/**
 * Flaggan på ett provsvar. Källan är alltid labbets egen referensflagga
 * plus en deterministisk regel (känd diagnos? liten avvikelse? trend?) —
 * aldrig en AI-bedömning av patientens hälsotillstånd. Regelspåret som
 * motiverar flaggan visas alltid i UI:t ("varför flaggat").
 */
export type Flagga = "normal" | "avvikande_vantat" | "avvikande_krav_bedomning";

export interface Hamtning {
  datum: string; // ISO-datum
}

export interface Lakemedel {
  namn: string; // inkl. styrka, t.ex. "Metformin 500 mg"
  dosering: string; // t.ex. "1 x 2"
  forskrivet: string; // ISO-datum för senaste förskrivning
  mangd: string; // t.ex. "100 tabletter"
  dagarsForbrukning: number; // hur många dagar ett uttag räcker enligt dosering
  hamtningar: string[]; // ISO-datum för uttag (simulerad Förskrivningskollen), äldst först
  narkotikaklassat: boolean;
}

export interface Besok {
  datum: string;
  typ: string; // "Läkarbesök", "Telefonkontakt", "Sjuksköterskebesök" ...
  anteckning: string; // kort sammanfattning
}

export interface Anteckning {
  id: string;
  datum: string;
  rubrik: string;
  /** Läkarens egen text: kort, förkortningar bevarade, kollegial. */
  klinisk: string;
  /** Klarspråksversion för 1177 — förförfattad, märks som AI-genererad och kräver egen granskning. */
  patientvanlig?: string;
  signerad: boolean;
}

export type Kanal = "1177" | "brev" | "besok_med_brev";

export interface Patient {
  id: string;
  namn: string;
  /** Fejkat format ÅÅÅÅMMDD-XXXX — inte riktiga nummer. */
  personnummer: string;
  alder: number;
  kon: "kvinna" | "man";
  yrke?: string;
  kroniskaDiagnoser: string[];
  aktivaLakemedel: Lakemedel[];
  besokshistorik: Besok[];
  anteckningar: Anteckning[];
  /**
   * Kommunikationsflagga satt av personal (tolk, låg digital vana).
   * Agenten läser bara flaggan — den bedömer aldrig själv vem som
   * "verkar" behöva tolk.
   */
  kommunikation?: { flagga: string; kanal: Kanal };
}

export interface LabbVarde {
  analys: string; // t.ex. "PSA", "Hb", "CRP"
  varde: string; // "8,4 µg/L"
  referens: string; // "< 4,0 µg/L"
  /** Labbets egen referensflagga, följer med svaret från labbet. */
  flaggadAvLab: boolean;
  tidigare?: { datum: string; varde: string }[];
}

interface ArendeBas {
  id: string;
  patientId: string;
  skapad: string; // ISO-datum
  rubrik: string; // kort beskrivning i kölistan
}

export interface ProvsvarArende extends ArendeBas {
  typ: "provsvar";
  varden: LabbVarde[];
  flagga: Flagga;
  /** Regelspåret bakom flaggan — visas i "varför flaggat". */
  flaggMotivering: string[];
}

export interface ReceptArende extends ArendeBas {
  typ: "recept";
  lakemedelNamn: string; // pekar på patientens aktiva läkemedel
  onskemal: string; // patientens begäran, t.ex. via 1177
}

export interface SjukintygArende extends ArendeBas {
  typ: "sjukintyg";
  diagnos: { text: string; icd10: string };
  sysselsattning: string;
  begardPeriod: { fran: string; till: string; grad: 25 | 50 | 75 | 100 };
  /** Fält där journaldokumentationen ännu inte stödjer intyget — flaggas, fylls aldrig i. */
  saknatUnderlag: string[];
}

export type RemissMottagare = "kardiologi" | "psykiatri" | "dermatologi";

export interface RemissArende extends ArendeBas {
  typ: "remiss";
  fragestallning: string;
  foreslagnaMottagare: RemissMottagare[];
}

export interface MeddelandeArende extends ArendeBas {
  typ: "meddelande";
  /** Patientens råtext från 1177, oredigerad. */
  ratext: string;
  /**
   * Strukturerad extraktion till journalmall. Extraktion, aldrig tolkning:
   * bara det patienten faktiskt skrivit, omflyttat till mallens fält.
   */
  extraktion: { falt: string; innehall: string }[];
}

export type Arende =
  | ProvsvarArende
  | ReceptArende
  | SjukintygArende
  | RemissArende
  | MeddelandeArende;

/** Utgående beställning som bevakas: remiss eller labborder. */
export interface Bevakning {
  id: string;
  patientId: string;
  typ: "remiss" | "labborder";
  till: string; // mottagare/lab
  avser: string;
  skickad: string; // ISO-datum
  /** Regionens publicerade svarstidsnorm i dagar — bevakningen jämför bara datum. */
  svarstidsnormDagar: number;
  besvarad?: string; // ISO-datum om svar inkommit
}

/** SBAR-utkast per mottagande specialitet (förförfattat per patient × mottagare). */
export interface SbarUtkast {
  mottagare: RemissMottagare;
  situation: string;
  bakgrund: string;
  aktuellt: string;
  rekommendation: string;
  /** Vilka journalfakta som medvetet utelämnats för denna mottagare, med regelhänvisning. */
  utelamnat: string[];
}

export interface FrasBlock {
  diagnos: string;
  icd10: string;
  funktionsnedsattning: string;
  aktivitetsbegransning: string;
  behandling: string;
  /** FMB:s rekommenderade sjukskrivningstid, för lint-jämförelse. */
  fmbRekommendation: string;
}

/** Verbatimcitat ur intervjuerna — evidenslagret ("Grundat i intervju"). */
export interface Citat {
  person: string;
  roll: string;
  text: string;
  kontext?: string;
}

export type FeatureKey =
  | "queue"
  | "severity"
  | "normal_flow"
  | "renewal"
  | "sbar_referral"
  | "sjukintyg"
  | "dual_note"
  | "clone_note"
  | "bevakning"
  | "ehr_bridge"
  | "telefontid";
