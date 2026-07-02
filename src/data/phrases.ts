import type { FrasBlock } from "@/lib/types";

/**
 * Diagnos-kalibrerat frasbibliotek för sjukintyg — kodifieringen av de
 * "lathundar" läkare bygger själva över år för att slippa FK-kompletteringar.
 *
 * Fraserna är beprövad boilerplate-STRUKTUR i FK:s förväntade språk
 * (DFA-kedjan: diagnos → funktionsnedsättning → aktivitetsbegränsning).
 * De är aldrig fallspecifik bedömning: läkarens egen beskrivning av just
 * den här patienten har ett eget obligatoriskt fält som ALDRIG förifylls.
 */
export const FRASBIBLIOTEK: FrasBlock[] = [
  {
    diagnos: "Utmattningssyndrom",
    icd10: "F43.8A",
    funktionsnedsattning:
      "Uttalad kognitiv uttröttbarhet med nedsatt koncentrationsförmåga, försämrat närminne och förlängd återhämtningstid efter mental ansträngning. Nedsatt stresstolerans med fysiologiska stressreaktioner vid krav. Sömnstörning med uppvaknanden. Bedömningen grundas på anamnes och kliniska observationer vid upprepade besök.",
    aktivitetsbegransning:
      "Klarar inte att planera, prioritera eller hålla flera arbetsuppgifter i gång samtidigt. Klarar inte krav på simultankapacitet och ansvarstagande i arbetet. Behöver vila efter kortare kognitiv ansträngning, vilket är oförenligt med sammanhängande arbetspass. Begränsningarna är observerade vid besök samt beskrivna av patienten.",
    behandling:
      "Pågående: strukturerad återhämtning, sömnhygieniska åtgärder, samtalsbehandling (KBT), antidepressiv medicinering. Planerat: gradvis aktivering och arbetsförmågebedömning inför successiv återgång.",
    fmbRekommendation:
      "FMB: vid utmattningssyndrom överstiger sjukskrivningstiden ofta 6 månader i akut fas; kognitiva restsymtom kan motivera längre tid (upp till 1 år eller mer).",
  },
  {
    diagnos: "Depression, medelsvår episod",
    icd10: "F32.1",
    funktionsnedsattning:
      "Sänkt grundstämning, nedsatt initiativ- och beslutsförmåga, nedsatt koncentration och uthållighet, förändrad sömn och energilöshet. Svårighetsgrad: måttlig. Bedömningen grundas på anamnes, klinisk observation och skattningsskala vid besök.",
    aktivitetsbegransning:
      "Klarar inte att ta initiativ till, påbörja och slutföra arbetsuppgifter. Klarar inte arbetsmoment som kräver koncentration under längre stunder eller kontakt med många människor. Begränsningarna gäller även vardagliga aktiviteter i hemmet.",
    behandling:
      "Pågående: antidepressiv läkemedelsbehandling under upptitrering, uppföljande läkarkontakt, samtalsbehandling. Planerat: effektutvärdering och ställningstagande till arbetsåtergång i deltid.",
    fmbRekommendation:
      "FMB: vid medelsvår till svår depressiv episod kan arbetsförmågan vara nedsatt upp till 6 månader.",
  },
  {
    diagnos: "Lumbago",
    icd10: "M54.5",
    funktionsnedsattning:
      "Rörelse- och belastningssmärta i ländrygg med nedsatt rörlighet vid flexion och rotation samt smärthämmad kraft i bål. Svårighetsgrad anges utifrån klinisk undersökning. Bedömningen grundas på anamnes och statusfynd vid besök.",
    aktivitetsbegransning:
      "Klarar inte tunga eller upprepade lyft, långvarigt framåtböjt arbete eller långvarigt stillasittande utan positionsbyte. Klarar inte de bärande momenten i nuvarande arbetsuppgifter. Konkreta exempel kopplade till arbetsuppgifterna anges av intygsutfärdaren.",
    behandling:
      "Pågående: analgetika vid behov, rörelseråd, fysioterapi. Planerat: successiv återgång med anpassade arbetsuppgifter om möjligt.",
    fmbRekommendation:
      "FMB: vid akut lumbago utan rotpåverkan är arbetsförmågan i fysiskt tunga arbeten vanligen nedsatt upp till några veckor; tider över beslutsstödet ska motiveras i intyget.",
  },
];

export const frasForIcd = (icd10: string): FrasBlock | undefined =>
  FRASBIBLIOTEK.find((f) => f.icd10 === icd10);
