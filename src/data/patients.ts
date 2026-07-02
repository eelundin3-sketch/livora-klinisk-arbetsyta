import type { Patient } from "@/lib/types";

/**
 * Syntetiskt patientdataset — byggblock noll.
 *
 * 16 patienter, åldersspridning som liknar en vårdcentralspanel, medvetet
 * inte bara friska 30-åringar. Personnummer är fejkade (formatet är rätt,
 * siffrorna är påhittade). Allt är statiskt seedat: determinism slår realism.
 */
export const PATIENTER: Patient[] = [
  {
    id: "p1",
    namn: "Gösta Lindqvist",
    personnummer: "19580311-1237",
    alder: 68,
    kon: "man",
    yrke: "Pensionerad byggnadssnickare",
    kroniskaDiagnoser: ["Hypertoni"],
    aktivaLakemedel: [
      {
        namn: "Amlodipin 5 mg",
        dosering: "1 x 1",
        forskrivet: "2026-02-10",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-02-12", "2026-05-20"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-24",
        typ: "Läkarbesök",
        anteckning:
          "Hälsokontroll. Vattenkastningsbesvär sedan i vintras, nokturi x2. PSA och urinsticka beställda.",
      },
      {
        datum: "2026-02-10",
        typ: "Sjuksköterskebesök",
        anteckning: "Blodtryckskontroll 138/84. Fortsatt Amlodipin.",
      },
      {
        datum: "2025-09-02",
        typ: "Läkarbesök",
        anteckning: "Årskontroll hypertoni. Välmående. BT 142/88.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p2",
    namn: "Margit Åkesson",
    personnummer: "19470528-2242",
    alder: 79,
    kon: "kvinna",
    yrke: "Pensionerad textillärare",
    kroniskaDiagnoser: ["Diabetes typ 2", "Hypertoni", "Förmaksflimmer"],
    aktivaLakemedel: [
      {
        namn: "Metformin 500 mg",
        dosering: "1 x 2",
        forskrivet: "2026-01-15",
        mangd: "200 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-01-16", "2026-04-28"],
        narkotikaklassat: false,
      },
      {
        namn: "Apixaban 5 mg",
        dosering: "1 x 2",
        forskrivet: "2026-01-15",
        mangd: "168 tabletter",
        dagarsForbrukning: 84,
        hamtningar: ["2026-01-16", "2026-04-05"],
        narkotikaklassat: false,
      },
      {
        namn: "Bisoprolol 5 mg",
        dosering: "1 x 1",
        forskrivet: "2026-01-15",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-01-16", "2026-04-28"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-26",
        typ: "Läkarbesök",
        anteckning:
          "Tilltagande trötthet och andfåddhet vid trappgång. Blek. Nytt blodstatus beställt, tredje kontrollen sedan april.",
      },
      {
        datum: "2026-05-15",
        typ: "Telefonkontakt",
        anteckning: "Trötthet. Hb i maj 112 (128 i april). Kontroll om 6 veckor.",
      },
      {
        datum: "2026-04-03",
        typ: "Läkarbesök",
        anteckning: "Årskontroll diabetes. HbA1c 51. Hb 128, lätt sänkt.",
      },
      {
        datum: "2026-01-15",
        typ: "Läkarbesök",
        anteckning: "Läkemedelsgenomgång. Oförändrad medicinering.",
      },
    ],
    anteckningar: [
      {
        id: "p2-a1",
        datum: "2026-06-26",
        rubrik: "Läkarbesök — trötthet, blekhet",
        klinisk:
          "79-årig kvinna, DM2, HT, FF på apixaban. Tilltagande trötthet 3 mån, dyspné vid trappgång. Blek, AT ua f.ö. Buk mjuk oöm. PR ej utförd. Hb-trend fallande. Nytt blodstatus, F-Hb x3 beställt. Gastroskopiremiss skickad i maj, ännu obesvarad.",
        patientvanlig:
          "Du har varit trött en längre tid och ditt blodvärde har sjunkit vid de senaste provtagningarna. Vi har tagit nya blodprover och väntar fortfarande på tid för magsäcksundersökningen (gastroskopi) som vi skickade remiss för i maj. Blodförtunnande medicinen kan bidra, men vi vill ta reda på orsaken ordentligt.",
        signerad: true,
      },
    ],
  },
  {
    id: "p3",
    namn: "Ali Hassan",
    personnummer: "19720904-3319",
    alder: 54,
    kon: "man",
    yrke: "Busschaufför",
    kroniskaDiagnoser: ["Reumatoid artrit"],
    aktivaLakemedel: [
      {
        namn: "Metotrexat 2,5 mg",
        dosering: "6 tabletter 1 gång/vecka",
        forskrivet: "2026-03-02",
        mangd: "100 tabletter",
        dagarsForbrukning: 112,
        hamtningar: ["2026-03-03", "2026-06-18"],
        narkotikaklassat: false,
      },
      {
        namn: "Folacin 5 mg",
        dosering: "1 tablett dagen efter metotrexat",
        forskrivet: "2026-03-02",
        mangd: "98 tabletter",
        dagarsForbrukning: 686,
        hamtningar: ["2026-03-03"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-30",
        typ: "Telefonkontakt",
        anteckning:
          "Feber 38,6 sedan två dagar, hosta. Står på metotrexat. CRP och blodstatus beställda akut.",
      },
      {
        datum: "2026-03-02",
        typ: "Läkarbesök",
        anteckning: "RA stabil. Reumatologen sköter grundbehandlingen.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p4",
    namn: "Eva Nordin",
    personnummer: "19650117-4428",
    alder: 61,
    kon: "kvinna",
    yrke: "Ekonomiassistent",
    kroniskaDiagnoser: ["Hyperlipidemi", "Hypertoni"],
    aktivaLakemedel: [
      {
        namn: "Atorvastatin 20 mg",
        dosering: "1 x 1",
        forskrivet: "2026-01-20",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-01-21", "2026-04-30"],
        narkotikaklassat: false,
      },
      {
        namn: "Kandesartan 8 mg",
        dosering: "1 x 1",
        forskrivet: "2026-01-20",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-01-21", "2026-04-30"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-22",
        typ: "Sjuksköterskebesök",
        anteckning: "Årsprover inför läkarkontroll. BT 132/82.",
      },
      {
        datum: "2025-06-18",
        typ: "Läkarbesök",
        anteckning: "Årskontroll. LDL 3,2 på statin. Oförändrad dos.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p5",
    namn: "Lars Bergström",
    personnummer: "19680230-5561",
    alder: 58,
    kon: "man",
    yrke: "Gymnasielärare",
    kroniskaDiagnoser: [],
    aktivaLakemedel: [],
    besokshistorik: [
      {
        datum: "2026-06-18",
        typ: "Läkarbesök",
        anteckning:
          "Hälsokontroll utan besvär. Rutinprover inkl. TSH. Mår bra, motionerar regelbundet.",
      },
      {
        datum: "2024-11-05",
        typ: "Läkarbesök",
        anteckning: "TSH 4,5 vid hälsokontroll, symtomfri. Ingen åtgärd, kontroll vid nästa provtagning.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p6",
    namn: "Karin Söderberg",
    personnummer: "19810442-6674",
    alder: 45,
    kon: "kvinna",
    yrke: "Butikschef",
    kroniskaDiagnoser: ["Diabetes typ 2"],
    aktivaLakemedel: [
      {
        namn: "Metformin 850 mg",
        dosering: "1 x 2",
        forskrivet: "2026-02-01",
        mangd: "200 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-02-02", "2026-05-12"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-25",
        typ: "Sjuksköterskebesök",
        anteckning: "Diabeteskontroll. Vikt stabil. HbA1c taget.",
      },
      {
        datum: "2026-01-28",
        typ: "Läkarbesök",
        anteckning: "Årskontroll diabetes. HbA1c 53. Kostgenomgång.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p7",
    namn: "Johan Ek",
    personnummer: "19920615-7787",
    alder: 34,
    kon: "man",
    yrke: "Systemutvecklare",
    kroniskaDiagnoser: [],
    aktivaLakemedel: [],
    besokshistorik: [
      {
        datum: "2026-06-27",
        typ: "Läkarbesök",
        anteckning:
          "Trötthet några månader, misstanke om stressrelaterad genes. TSH och blodstatus för att utesluta somatik.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p8",
    namn: "Sofia Lindgren",
    personnummer: "19970823-8893",
    alder: 29,
    kon: "kvinna",
    yrke: "Sjuksköterska",
    kroniskaDiagnoser: [],
    aktivaLakemedel: [],
    besokshistorik: [
      {
        datum: "2026-06-29",
        typ: "Sjuksköterskebesök",
        anteckning: "Yrsel i samband med värmeböljan. Blodstatus och elektrolyter tagna.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p9",
    namn: "Birgitta Ström",
    personnummer: "19600207-9916",
    alder: 66,
    kon: "kvinna",
    yrke: "Pensionerad receptionist",
    kroniskaDiagnoser: ["Hypertoni"],
    aktivaLakemedel: [
      {
        namn: "Enalapril 10 mg",
        dosering: "1 x 1",
        forskrivet: "2026-03-15",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-03-16", "2026-06-20"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-30",
        typ: "Läkarbesök",
        anteckning:
          "Tryck över bröstet vid ansträngning senaste månaden. Även pigmenterad hudförändring vä underben samt oro och sömnsvårigheter sedan makens bortgång.",
      },
      {
        datum: "2026-03-15",
        typ: "Läkarbesök",
        anteckning: "Blodtryckskontroll. Sorgereaktion, erbjuden kurator, avböjt.",
      },
    ],
    anteckningar: [
      {
        id: "p9-a1",
        datum: "2026-06-30",
        rubrik: "Läkarbesök — bröstsmärta, hudförändring, oro",
        klinisk:
          "66-årig kvinna, HT. Sedan ~1 mån retrosternalt tryck vid ansträngning, släpper i vila efter ~5 min. Ingen utstrålning. EKG på VC: sinusrytm, ST ua. BT 148/88. Vä underben: 8 mm pigmenterad lesion, oregelbunden kant, färgskiftning. Sedan makens död i feb: oro, insomningssvårigheter, vaknar 04, nedstämdhet vissa dagar, ej suicidtankar. Plan: arbetsprov via kardiolog, hudremiss för dermatoskopi, uppföljning mående 4 v.",
        patientvanlig:
          "Du har haft tryck över bröstet när du anstränger dig. Hjärtfilmen (EKG) hos oss var normal, men vi vill att hjärtspecialist gör ett arbetsprov — du får en kallelse hem. Fläcken på vänster underben ska hudläkare titta på, remiss är skickad. Vi bokar också en uppföljning om fyra veckor för att prata om sömnen och oron efter din makes bortgång.",
        signerad: true,
      },
    ],
  },
  {
    id: "p10",
    namn: "Kurt Öhman",
    personnummer: "19540719-1148",
    alder: 72,
    kon: "man",
    yrke: "Pensionerad lastbilschaufför",
    kroniskaDiagnoser: ["Hypertoni", "Ischemisk hjärtsjukdom"],
    aktivaLakemedel: [
      {
        namn: "Metoprolol 50 mg",
        dosering: "1 x 1",
        forskrivet: "2025-10-02",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2025-10-05", "2026-01-04"],
        narkotikaklassat: false,
      },
      {
        namn: "Simvastatin 40 mg",
        dosering: "1 x 1",
        forskrivet: "2025-10-02",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2025-10-05", "2026-01-04"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-04-14",
        typ: "Telefonkontakt",
        anteckning: "Uteblev från bokad kontroll i mars. Ny tid erbjuden, tackade nej, ville höra av sig själv.",
      },
      {
        datum: "2025-10-02",
        typ: "Läkarbesök",
        anteckning: "Årskontroll. Stabil angina, BT 136/84. Recept förnyade 12 mån.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p11",
    namn: "Rebecka Ali",
    personnummer: "19880530-2261",
    alder: 38,
    kon: "kvinna",
    yrke: "Förskollärare",
    kroniskaDiagnoser: [],
    aktivaLakemedel: [
      {
        namn: "Sertralin 50 mg",
        dosering: "1 x 1",
        forskrivet: "2026-05-18",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-05-19"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-29",
        typ: "Läkarbesök",
        anteckning:
          "Uppföljning utmattningssyndrom. Kognitiva symtom kvarstår: minnessvikt, koncentrationssvårigheter, uttalad uttröttbarhet. Sömnen något bättre.",
      },
      {
        datum: "2026-05-18",
        typ: "Läkarbesök",
        anteckning:
          "Utmattningssyndrom efter längre tids hög arbetsbelastning. Insatt sertralin, samtalskontakt påbörjad, sjukskrivning 100 %.",
      },
      {
        datum: "2026-04-27",
        typ: "Telefonkontakt",
        anteckning: "Gråter i telefon, orkar inte arbeta. Akut tid bokad.",
      },
    ],
    anteckningar: [
      {
        id: "p11-a1",
        datum: "2026-06-29",
        rubrik: "Uppföljning utmattningssyndrom",
        klinisk:
          "38-årig kvinna, förskollärare. Utmattningssyndrom sedan april. Vid dagens besök: uttalad uttröttbarhet efter kognitiv ansträngning, glömmer överenskommelser, klarar ej planera verksamhet för barngrupp. Sömn förbättrad med rutiner, fortfarande uppvaknanden. Stämningsläge neutralt-sänkt. Fortsatt 100 % sjukskrivning, förlängning aktuell. KBT pågår. Åter 4 v.",
        patientvanlig:
          "Vi träffades för uppföljning av din utmattning. Du är fortfarande mycket trött efter tankekrävande uppgifter och har svårt med minne och koncentration — det är väntade symtom och de brukar förbättras långsamt. Sömnen har blivit något bättre. Sjukskrivningen fortsätter, och samtalsbehandlingen likaså. Vi ses igen om fyra veckor.",
        signerad: true,
      },
    ],
  },
  {
    id: "p12",
    namn: "Mats Johansson",
    personnummer: "19750812-3374",
    alder: 51,
    kon: "man",
    yrke: "Lagerarbetare",
    kroniskaDiagnoser: [],
    aktivaLakemedel: [
      {
        namn: "Naproxen 500 mg",
        dosering: "1 x 2 vid behov",
        forskrivet: "2026-06-15",
        mangd: "50 tabletter",
        dagarsForbrukning: 25,
        hamtningar: ["2026-06-16"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-15",
        typ: "Läkarbesök",
        anteckning: "Ländryggssmärta 3 veckor efter tungt lyft. Ingen röd flagga. Naproxen, rörelseråd.",
      },
    ],
    anteckningar: [
      {
        id: "p12-a1",
        datum: "2026-06-15",
        rubrik: "Läkarbesök — lumbago",
        klinisk:
          "51-årig man, lagerarbetare. Lumbago efter lyft för 3 v sedan. Ingen utstrålning, inga neurologiska bortfall, SLR neg. Öm paravertebralt L4-L5. Naproxen vb, rörelseråd, åter vid utebliven förbättring.",
        signerad: true,
      },
    ],
  },
  {
    id: "p13",
    namn: "Elsa Vikström",
    personnummer: "19420106-4487",
    alder: 84,
    kon: "kvinna",
    yrke: "Pensionerad hemsamarit",
    kroniskaDiagnoser: ["Hjärtsvikt", "Artros", "Kronisk njursvikt stadium 3"],
    aktivaLakemedel: [
      {
        namn: "Furosemid 40 mg",
        dosering: "1 x 1",
        forskrivet: "2026-03-20",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-03-21", "2026-06-25"],
        narkotikaklassat: false,
      },
      {
        namn: "Ramipril 5 mg",
        dosering: "1 x 1",
        forskrivet: "2026-03-20",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2026-03-21", "2026-06-25"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-28",
        typ: "Sjuksköterskebesök",
        anteckning: "Kontroll elektrolyter och kreatinin efter dosjustering furosemid.",
      },
      {
        datum: "2026-03-20",
        typ: "Läkarbesök",
        anteckning: "Ökad bensvullnad. Furosemid höjd. Provkontroll om ca 3 mån.",
      },
    ],
    anteckningar: [],
    kommunikation: {
      flagga: "Låg digital vana — läser inte 1177, dottern har läsbehörighet men sporadiskt",
      kanal: "brev",
    },
  },
  {
    id: "p14",
    namn: "Amir Khalil",
    personnummer: "19790925-5593",
    alder: 47,
    kon: "man",
    yrke: "Taxichaufför",
    kroniskaDiagnoser: ["Kronisk ländryggssmärta"],
    aktivaLakemedel: [
      {
        namn: "Oxikodon 5 mg",
        dosering: "1 x 3 vid behov, max 3/dygn",
        forskrivet: "2026-04-01",
        mangd: "90 tabletter",
        dagarsForbrukning: 30,
        hamtningar: ["2026-04-02", "2026-04-24", "2026-05-15", "2026-06-05"],
        narkotikaklassat: true,
      },
      {
        namn: "Paracetamol 1 g",
        dosering: "1 x 4",
        forskrivet: "2026-04-01",
        mangd: "100 tabletter",
        dagarsForbrukning: 25,
        hamtningar: ["2026-04-02", "2026-05-02", "2026-06-01"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-04-01",
        typ: "Läkarbesök",
        anteckning:
          "Kronisk ländryggssmärta, skov. Oxikodon insatt som korttidsbehandling med tydlig nedtrappningsplan. Uppföljning bokad — patienten uteblev 2026-05-06.",
      },
      {
        datum: "2025-11-12",
        typ: "Läkarbesök",
        anteckning: "Ryggsmärta, fysioterapi rekommenderad. Vill helst ha tabletter.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p15",
    namn: "Linnea Dahl",
    personnummer: "20000418-6612",
    alder: 26,
    kon: "kvinna",
    yrke: "Student",
    kroniskaDiagnoser: [],
    aktivaLakemedel: [],
    besokshistorik: [
      {
        datum: "2025-08-14",
        typ: "Läkarbesök",
        anteckning: "Okomplicerad cystit, behandlad med pivmecillinam.",
      },
    ],
    anteckningar: [],
  },
  {
    id: "p16",
    namn: "Rune Sandberg",
    personnummer: "19510203-7729",
    alder: 75,
    kon: "man",
    yrke: "Pensionerad maskinist",
    kroniskaDiagnoser: ["Hypertoni", "Diabetes typ 2", "Venöst bensår vä underben"],
    aktivaLakemedel: [
      {
        namn: "Enalapril 20 mg",
        dosering: "1 x 1",
        forskrivet: "2025-10-20",
        mangd: "100 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2025-10-20", "2026-01-15", "2026-04-10"],
        narkotikaklassat: false,
      },
      {
        namn: "Metformin 500 mg",
        dosering: "1 x 2",
        forskrivet: "2025-10-20",
        mangd: "200 tabletter",
        dagarsForbrukning: 100,
        hamtningar: ["2025-10-20", "2026-01-15", "2026-04-10"],
        narkotikaklassat: false,
      },
    ],
    besokshistorik: [
      {
        datum: "2026-06-24",
        typ: "Sjuksköterskebesök",
        anteckning: "Omläggning bensår v. underben. Sårstatus oförändrat, se anteckning.",
      },
      {
        datum: "2026-06-17",
        typ: "Sjuksköterskebesök",
        anteckning: "Omläggning bensår v. underben enligt ordination.",
      },
      {
        datum: "2026-06-10",
        typ: "Sjuksköterskebesök",
        anteckning: "Omläggning bensår v. underben enligt ordination.",
      },
      {
        datum: "2025-10-20",
        typ: "Läkarbesök",
        anteckning: "Årskontroll. Recept förnyade. Bensårsbehandling ordinerad.",
      },
    ],
    anteckningar: [
      {
        id: "p16-a1",
        datum: "2026-06-24",
        rubrik: "Omläggning venöst bensår",
        klinisk:
          "Omläggning venöst bensår vä underben enl. ordination. Såryta 2,5 x 1,8 cm, ren granulationsvävnad, ingen infektionsmisstanke. Lätt fuktande. Rengjort med NaCl, Mepilex Border, kompressionslinda. Patienten tolererar kompression väl. Nästa omläggning om 1 v.",
        signerad: true,
      },
      {
        id: "p16-a2",
        datum: "2026-06-17",
        rubrik: "Omläggning venöst bensår",
        klinisk:
          "Omläggning venöst bensår vä underben enl. ordination. Såryta 2,6 x 1,9 cm, ren granulationsvävnad, ingen infektionsmisstanke. Rengjort med NaCl, Mepilex Border, kompressionslinda. Nästa omläggning om 1 v.",
        signerad: true,
      },
    ],
  },
];

export const patientAvId = (id: string): Patient => {
  const p = PATIENTER.find((x) => x.id === id);
  if (!p) throw new Error(`Okänd patient: ${id}`);
  return p;
};
