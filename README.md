# Livora — Klinisk arbetsyta (demo)

En samlad arbetsyta för svensk primärvård: **en inkorg istället för fem flikar**, byggd inom regelverket (EU AI Act art. 6(3) / MDR) och grundad i 31 intervjuer med svensk vårdpersonal.

> ”Recept ska förnyas i en flik, journal skrivas i en annan, sjukintyg i en tredje, och sen ska man skicka iväg en remiss i ett fjärde system. Om man kunde samla allt … så hade det underlättat enormt.” — Lara, allmänmedicin

## Köra

```bash
npm install
npm run dev        # → http://localhost:3000
```

Välj en läkarpersona och landa i inkorgen. **All patientdata är syntetisk och deterministisk** (demots ”idag” är fast: 2 juli 2026) — samma demo två gånger i rad ger samma resultat. Ingen backend, ingen auth, inga AI-anrop: allt ”genererat” innehåll är förförfattat och märkt som ogranskat tills en läkare bekräftat det. En sidladdning nollställer demot.

```bash
npm test           # regelmotorns enhetstester (datumaritmetik, trösklar)
npm run typecheck
npm run build
```

## Demo-manus (sidoordningen är koreografin)

1. **Inkorg** — en lista över alla fem ärendetyper, filter-chips istället för flikar. Rött överst, sedan ålder. Klicka igenom 2–3 ärendetyper inline utan att lämna sidan (~20 sekunder — beviset för ”inga flikbyten”).
2. **Normalt provsvar** (Johan Ek) — en knapp ersätter tre steg: patientmeddelande, vidimering, journalrad.
3. **Rött provsvar** (Margit Åkesson) — försök hitta genvägen: den finns inte. Bara full granskning med obligatorisk egen bedömningstext.
4. **Receptförnyelse** (Kurt Öhman / Amir Khalil / Rune Sandberg) — gap-kontroll och överuttagskontroll med **synlig datumaritmetik**; det smidiga normalfallet finns också. Systemet för-stegar aldrig.
5. **Remiss** (Birgitta Ström) — samma besök, tre mottagare: SBAR-utkasten sida vid sida, med öppen redovisning av vad som utelämnats och varför.
6. **Sjukintyg** (Rebecka Ali / Mats Johansson) — FK-kalibrerat frasbibliotek, läkarens eget fält förifylls aldrig, DFA-luckor blockerar, signering och FK-inskick är två separata handlingar.
7. **Patientvy → anteckning** (Rebecka Ali) — dubbel målgrupp: läkarvyn orörd, patientvyn i klarspråk med egen granskning och AI-märkning.
8. **”Och förresten”** (Rune Sandberg) — Duplicera anteckning med dagens datum. Exakt det en läkare bad om, ordagrant.
9. **Bevakning** — utgående remisser mot regionens svarstidsnorm. Datum, aldrig allvarlighetsgradering.

Varje funktion har en **”Grundat i intervju”**-knapp med ordagranna citat ur intervjuerna, och en **”Regulatorisk gräns”**-rad som säger vad systemet medvetet inte gör.

## Regulatorisk design (varför demot ser ut som det gör)

Testet bakom varje funktion: *transformerar, sammanställer eller formaterar systemet en slutsats en kliniker redan dragit — med granskning innan något går vidare — eller drar det självt en ny slutsats om en patients tillstånd, brådska eller rätt till ersättning?* Det första är art. 6(3)-territorium; det andra är Annex III/MDR och byggs medvetet inte här.

Konkret i UI:t:

- **Amber = AI-genererat/ogranskat, grönt = läkarbekräftat.** Grönt är aldrig dekoration.
- Provsvarsflaggor = labbets egen flagga + deterministiskt regelspår (”varför flaggat” visar reglerna) — aldrig en bedömning av patienten.
- Bevakningen jämför datum mot publicerad svarstidsnorm — aldrig innehåll.
- Inget skickas automatiskt: inte till journalen, inte till 1177, inte till FK.
- Kanalval (brev/1177) läser en flagga personal redan satt — systemet bedömer aldrig självt vem som behöver tolk eller brev.

Se `docs/superpowers/specs/2026-07-02-livora-klinisk-arbetsyta-design.md` för hela designbeslutet.

## Struktur

```
src/data/       seed: patienter, ärenden, bevakningar, SBAR-utkast, frasbibliotek, intervjucitat
src/lib/        typer, regelmotor (ren datumaritmetik, testad), klientstore, demodatum
src/components/ shell, kö, åtgärdspaneler, patientvy, bevakning, ui-primitiver
```
