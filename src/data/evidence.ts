import type { Citat, FeatureKey } from "@/lib/types";

/**
 * Evidenslagret: verbatimcitat ur de 31 intervjuerna som motiverar varje
 * funktion. Citaten är ordagranna — inte omskrivna.
 */
export const EVIDENS: Record<FeatureKey, Citat[]> = {
  queue: [
    {
      person: "Lara",
      roll: "Specialist i allmänmedicin",
      text: "Recept ska förnyas i en flik, journal skrivas i en annan, sjukintyg i en tredje, och sen ska man skicka iväg en remiss i ett fjärde system. Om man kunde samla allt, eller om ett system kunde förstå helheten, så hade det underlättat enormt mycket.",
      kontext: "Om de fragmenterade systemen som splittrar arbetsdagen.",
    },
    {
      person: "Isabel",
      roll: "Läkare, jourtung kirurgisk specialitet",
      text: "Nu har jag liksom, igår satt jag i två timmar och signerade av gamla grejer. Typ 200 grejer. Nu har jag 300 anteckningar att signera av fortfarande som jag har satt den här... har tid att göra liksom.",
      kontext: "Om backloggen av osignerade anteckningar i signeringskorgen.",
    },
    {
      person: "Ferda",
      roll: "Läkare, akuten och vårdcentral",
      text: "Ibland hinner jag rensa allting efter min arbetstid också. Det kan ta kanske 30-40 minuter extra... och då nollar jag den oftast. Ibland kanske det är 2-3 ärenden kvar. Och sen när jag kommer tillbaks dagen efter, då är det 15-20 nya... och sen blir det samma sak igen och igen.",
      kontext: "Om den dagliga cykeln att tömma inkorgen på obetald övertid.",
    },
    {
      person: "Carina Augustsson",
      roll: "Verksamhetschef",
      text: "Genomsnittet låg på en fyrtio osignerade. Hade jag en läkare som låg upp mot 200 tog jag kontakt – då blir arbetsbördan så pass allvarlig att jag drar ner på patienttider, för då blir det patientsäkert osäkert.",
      kontext: "Om chefens gränsvärden för antal osignerade poster i signeringskorgen.",
    },
  ],
  severity: [
    {
      person: "Hakan Kurt",
      roll: "Läkare, vårdcentral",
      text: "jag har ju 32 som väntar signering, och 15 av dem har ju asterisk på den.",
      kontext: "Om hans signeringskö i TakeCare vid intervjutillfället, med flaggade provsvar.",
    },
    {
      person: "Hakan Kurt",
      roll: "Läkare, vårdcentral",
      text: "Och jag har ju kollat alla 15 och det är inget fel.",
      kontext: "Om att alla asteriskflaggade provsvar visade sig vara normala — flaggningen saknar nyans.",
    },
    {
      person: "Babak Badri",
      roll: "Kirurg (bukkirurg)",
      text: "Men det man kan effektivisera där, det är att till exempel att för läkaren göra en extra markering på dem där det är allvarliga saker, till exempel cancer. Så det hade man kunnat för då kan man på nåt sätt sortera det på ett lättare sätt att 'eller ja men de här blodproverna är blodprovssvaret de är utanför referens'.",
      kontext: "Om önskan att kunna sortera provsvar efter allvarlighetsgrad.",
    },
    {
      person: "Ferda",
      roll: "Läkare, akuten och vårdcentral",
      text: "Men det som tar tid, det är att du ska sortera allting. Om jag tar ett enkelt prov, då får jag tillbaks det samma dag eller dagen efter. Om dina prover ser bra ut, men andras ser allvarliga ut, då får jag ta dom först, och då får du kanske vänta en vecka. De som verkligen är akuta får ju prio.",
      kontext: "Om den manuella triageringen av provsvar efter allvarlighetsgrad.",
    },
  ],
  normal_flow: [
    {
      person: "Lola",
      roll: "Akutläkare",
      text: "det blir ju ingenting när det är när det bara är att signera av, när det inte är någonting med proverna, men när det är någonting så kan det ju bli bökigare då för då behöver det ju vidtas åtgärder och så.",
      kontext: "Om att normala provsvar är triviala att signera medan avvikande kräver åtgärder.",
    },
    {
      person: "Ikram",
      roll: "BT-läkare",
      text: "Ja ja ja, daganteckningar klickar jag bara igenom för jag vet att jag läser igenom dem dagligen innan jag skriver. Så det är bara klicka klicka klicka fort.",
      kontext: "Om hur rutinmässiga daganteckningar stämplas igenom snabbt i signeringskorgen.",
    },
    {
      person: "Babak Badri",
      roll: "Kirurg (bukkirurg)",
      text: "det är en handpåläggning det kan man liksom inte effektivisera eh utan det måste man titta på som läkare det är liksom det är en säkerhetsgrej.",
      kontext: "Om att signeringen av provsvar måste förbli en läkarhandling — bekräfta, inte automatisera.",
    },
    {
      person: "Hakan Kurt",
      roll: "Läkare, vårdcentral",
      text: "Sen jag skriver anteckning i systemet, typ patienten informerad digitalt. Blablabla.",
      kontext: "Om standardanteckningen som ändå måste skrivas efter varje normalt provsvar.",
    },
  ],
  renewal: [
    {
      person: "Alexandru",
      roll: "ST-läkare i psykiatri",
      text: "då kanske jag har sex, sju, åtta såna här receptförnyelser som jag måste öppna journalen, se vad de önskar, se om det är rimligt, se om det är lämpligt, kolla, återigen läs journalen, har de kommit på sina besök, är det narkotikaklassade preparat, följer de sin användning, överanvänder de sina mediciner",
      kontext: "Om checklistan som varje receptförnyelse i dagens slutbatch kräver.",
    },
    {
      person: "Alexandru",
      roll: "ST-läkare i psykiatri",
      text: "\"Jag skrev ut 100 tabletter för en månad sedan, det här är orimligt. Antingen har de tappat bort sina tabletter, sålt sina tabletter eller överkonsumerat sina tabletter.\"",
      kontext: "Om datummatematiken som avslöjar orimliga förnyelser, särskilt för narkotikaklassade preparat.",
    },
    {
      person: "Hakan Kurt",
      roll: "Läkare, vårdcentral",
      text: "Så det är ju den viktigaste är ju, finns det nån glapp mellan recepten. Om patienten har slutat med medicin, du kan inte förnya på samma dos.",
      kontext: "Om glappkontrollen som är kärnan i varje receptförnyelse.",
    },
    {
      person: "Jessica Sternmarker",
      roll: "Akutläkare, administrativ chef",
      text: "Först så klickar man upp läkemedelsmodulen. Och så väntar man. Sen kan man söka på läkemedlet. Och så väntar man. Sen klickar man på läkemedlet. Och så väntar man.",
      kontext: "Om det klicktunga och långsamma förnyelseflödet i Cosmic.",
    },
  ],
  sbar_referral: [
    {
      person: "Ikram",
      roll: "BT-läkare",
      text: "Eh, jag tror man ska snarare anpassa till vem man skickar istället för vart man skickar ifrån. Det är mottagaren som avgör hur du skriver remissen",
      kontext: "Om att remisser måste anpassas till mottagande specialitet.",
    },
    {
      person: "Ferda",
      roll: "Läkare, akuten och vårdcentral",
      text: "ibland när jag inte har tid, då kopierar jag bara hela anteckningen. Jag copy-pastar in hela min anteckning i själva remissen och skickar iväg den. Den kan ibland bli lång men tyvärr blir det så för att tiden inte finns.",
      kontext: "Om tidsnödens copy-paste-remisser som blir långa och ostrukturerade.",
    },
    {
      person: "Alexandru",
      roll: "ST-läkare i psykiatri",
      text: "när jag får en remiss och den är så här två sidor lång alltså man suckar bara för att det är så här okej vi måste ta mig igenom hela det här och jag vet inte ens om, nu är jag lite krass men man skriver ju också dåliga remisser, det är ju information som inte är relevant eh som bara liksom du vet tar tid, grumlar bilden",
      kontext: "Om mottagarsidans lidande när remisser är uppblåsta och dåligt skrivna.",
    },
    {
      person: "Evangelos",
      roll: "Specialistläkare och chef",
      text: "Eh, för mig det är fel eftersom en remiss ska vara en sammanfattning av din medicinsk bedömning. Inte bara en länkande journalanteckning. Och den måste vara kort och koncis.",
      kontext: "Om principen att en remiss ska vara en kort och koncis sammanfattning av bedömningen.",
    },
  ],
  sjukintyg: [
    {
      person: "Lara",
      roll: "Specialist i allmänmedicin",
      text: "Om du missar ett ord eller inte är tillräckligt tydlig, då får du tillbaka det för komplettering. Och då måste man gå in i journalen igen, komma ihåg patienten, skriva om... Det tar oerhört mycket energi.",
      kontext: "Om Försäkringskassans kompletteringskrav på sjukintyg.",
    },
    {
      person: "Lara",
      roll: "Specialist i allmänmedicin",
      text: "Jag har byggt upp lite egna lathundar under åren, särskilt för vanliga diagnoser som utmattningssyndrom eller depression. Då har jag fraser som jag vet brukar fungera hos Försäkringskassan, så att jag slipper uppfinna hjulet varje gång.",
      kontext: "Om det egna frasbiblioteket för formuleringar som går igenom hos Försäkringskassan.",
    },
    {
      person: "Alexandru",
      roll: "ST-läkare i psykiatri",
      text: "i den översättningen från journalspråk till försäkringskassiska som det heter eh det är där problem uppstår helt enkelt det klaffar inte, läkare blir irriterade, patienter blir irriterade för att det inte går igenom.",
      kontext: "Om att översätta medicinsk bedömning till Försäkringskassans språk och format.",
    },
    {
      person: "Carina Augustsson",
      roll: "Verksamhetschef",
      text: "Kravet på precision är högt – man kan inte skriva \"patienten är deprimerad\" utan måste beskriva konkret, exempelvis att patienten sitter på stolen utan möjlighet att resa sig själv, hänger åt ena sidan eller saknar mimik.",
      kontext: "Om detaljnivån Försäkringskassan kräver i sjukintygets beskrivningar.",
    },
  ],
  dual_note: [
    {
      person: "Isabel",
      roll: "Läkare, jourtung kirurgisk specialitet",
      text: "Men då kan dom skriva ut en väldigt full mening med ta bort mina förkortningar för att patienten ska förstå sin journal, vilket jag är problematiskt för då orkar ingen läsa anteckningarna sen för de är för långa.",
      kontext: "Om att sekreterare skriver ut hennes korta anteckningar för patientläsbarhet så att den kliniska läsbarheten förstörs.",
    },
    {
      person: "Karin Wallström",
      roll: "Specialist i allmänmedicin",
      text: "Bara på mindre än ett dygn hade det blivit 85 centimeter journaltext.",
      kontext: "Om hur mycket dubblerad journaltext en enda akutpatient genererade på under ett dygn.",
    },
    {
      person: "Muaad",
      roll: "ST-läkare, öron-näsa-hals",
      text: "Ja, eller att man behöver skriva typ A4-mängd av text om varför patienten, vad är det som har hänt med patienten och vad är det, och Försäkringskassan, du vet, de vill inte ha medicinskt språk. Jaha. Så man måste i lekmanstermer liksom beskriva hela patientens historia till exempel.",
      kontext: "Om behovet av att skriva om samma innehåll i lekmannaspråk för en annan mottagare.",
    },
    {
      person: "Anders Kjellgren",
      roll: "Verksamhetschef",
      text: "journalen fylls med väldigt mycket text, och det händer att sjuksköterskan till och med kopierar in läkarens anteckning bara för att markera att den är viktig",
      kontext: "Om dubbeldokumentation där samma anteckning kopieras mellan yrkesgrupper.",
    },
  ],
  clone_note: [
    {
      person: "Hakan Kurt",
      roll: "Läkare, vårdcentral",
      text: "Om det skulle vara nån funktion som hjälper till att om jag klickar på den anteckningen, som 5:e mars, om jag skulle ha nån möjlighet att skapa samma anteckning med dagens datum. Det skulle vara perfekt för oss och hantera våran admin.",
      kontext: "Om den uttryckliga önskan att kunna klona en tidigare anteckning med dagens datum.",
    },
    {
      person: "Anonym",
      roll: "Distriktsläkare",
      text: "En förlängning kräver ett helt nytt intyg med nya datum och en ny undersökning — det finns ingen \"förläng\"-knapp — även om tidigare information underlättar.",
      kontext: "Om att förlängning av sjukskrivning kräver ett helt nytt intyg utan förläng-knapp.",
    },
    {
      person: "Jacob",
      roll: "AT-läkare",
      text: "nåt som underlättar är att vi har såna här... eh färdiga fraser och meningar som man kan... implementera... till exempel neurologstatus eller undersökning en... en fullt normal... neurologisk status då. Då finns det ju färdiga mallar... eh som man bara liksom eh... kopierar in",
      kontext: "Om den befintliga vanan att kopiera in färdiga fraser och mallar i anteckningar.",
    },
  ],
  bevakning: [
    {
      person: "Ikram",
      roll: "BT-läkare",
      text: "Men det admin-belastningen som kommer från remissen är att du ska bevaka remiss-svaret. Där vi säger du ska titta när remiss-svaret har kommit, vilket är jättelätt går att missa om du inte tittar i din signeringskorg varje morgon.",
      kontext: "Om att remissens verkliga admin-börda är bevakningen av svaret, inte skrivandet.",
    },
    {
      person: "Ikram",
      roll: "BT-läkare",
      text: "Och om remissen avvisas, då har du plötsligt en patient som du träffade förra veckan som har gått hem och du har planerat allt och nu har du sex nya patienter att träffa idag. Men plötsligt har du ett jobb att göra med den patienten du träffade förra veckan. För den vårdcentralen vill inte ta emot den patienten. Så nu måste du bråka med vårdcentralen eller skriva en ny remiss eller ringa telefon.",
      kontext: "Om det plötsliga merarbetet när en remiss avvisas.",
    },
    {
      person: "Hakan Kurt",
      roll: "Läkare, vårdcentral",
      text: "Jag har ju 240 som jag behöver bevaka så hur ska jag hitta den?",
      kontext: "Om hans osorterade bevakningslista i TakeCare med 240 poster.",
    },
    {
      person: "Christoffer",
      roll: "ST-läkare, öron-näsa-hals",
      text: "Om man eh har tänkt att det ska vara iväg på semester så har du tagit massa cancerprover och tagit massa liksom vävnadsbitar och sen så eh då kan du liksom inte... Då kan du inte låta det ligga över semestern",
      kontext: "Om att cancerprovsvar inte kan lämnas obevakade över en semester.",
    },
  ],
  ehr_bridge: [
    {
      person: "Niroda Ali",
      roll: "BT- och ST-studierektor i allmänmedicin",
      text: "avsaknaden av koppling mellan 1177 och Cosmic gör att en del sköterskor klistrar in hela meddelandekonversationer från 1177 i Cosmic-anteckningen i stället för att sammanfatta — ett onödigt arbete hon själv lärt sig undvika genom åren.",
      kontext: "Om att den saknade kopplingen mellan 1177 och Cosmic tvingar fram manuell inklistring.",
    },
    {
      person: "Evangelos",
      roll: "Specialistläkare och chef",
      text: "Inte gå på 1177, logga in med, logga, personnummer, ladda upp det här intyget, det här brevet, jag måste ladda ner lokalt i datorn som PDF, därefter ladda upp på 1177 och därefter skicka. Det är helt, gammaldags, som ett Windows 2000.",
      kontext: "Om det manuella PDF-flödet för att skicka ett brev från journalen till patienten via 1177.",
    },
    {
      person: "David",
      roll: "Läkare, vårdcentral",
      text: "Så dom dom sköter det liksom. Och vi kommer in i ett meddelande från 1177, man copy-pastar den... och sen skickar ett meddelande till läkare. Och då har jag fått det här meddelandet och kan jag besvara det.",
      kontext: "Om hur sjuksköterskor copy-pastar 1177-meddelanden in i Cosmic och vidarebefordrar till läkaren.",
    },
    {
      person: "Rasmus Ingvarsson",
      roll: "ST-läkare i allmänmedicin",
      text: "systemen i Sverige kommunicerar inte med varandra, inte ens om de kör samma journalsystem",
      kontext: "Om interoperabilitetsbristen mellan regioner även med identiska journalsystem.",
    },
  ],
  telefontid: [
    {
      person: "Alexander",
      roll: "Läkare, dagbakjour på psykiatriakuten",
      text: "Har ju både patientkontakt eh per telefon, så att det kanske är 20-30 samtal per dag. Eh, och sen på det så kanske man handlägger, fyra, tre-fyra konsulter eh som man träffar själv fysiskt, och sen så handleder man AT-läkarna som kanske träffar 10 patienter på en dag liksom.",
      kontext: "Om telefonvolymen under en dag som dagbakjour: 20-30 samtal.",
    },
    {
      person: "Carina Augustsson",
      roll: "Verksamhetschef",
      text: "Mellan tolv och halv ett ligger en telefontid där läkaren åtgärdar provsvar och följer upp hur läkemedel fungerat, innan lunch vid halv ett.",
      kontext: "Om telefontidens placering och innehåll i läkarens schema.",
    },
    {
      person: "David",
      roll: "Läkare, vårdcentral",
      text: "Alltså det är ju baserat på bokade tider. Från 8 kanske telefontid från 8 till 8.30. En kvart per patient.",
      kontext: "Om att arbetsdagen börjar med schemalagd telefontid, en kvart per patient.",
    },
    {
      person: "Jonatan",
      roll: "Läkare, vårdcentral",
      text: "Nej, problemet är oftast att man inte riktigt hinner läsa in sig på historiken inför patientbesöket. Då patienter till exempel kan ha uppemot tio års sjukdomshistorik.",
      kontext: "Om bristen på förberedelsetid inför samtal och besök — motiverar en samtalsförberedande sammanfattning.",
    },
  ],
};
