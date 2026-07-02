import { describe, expect, it } from "vitest";
import {
  arendeAlderDagar,
  bevakningStatus,
  dagarMellan,
  gapKontroll,
  koSortering,
  plusDagar,
  uttagsmonster,
} from "./rules";
import type { Bevakning, Lakemedel } from "./types";

const lakemedel = (delar: Partial<Lakemedel>): Lakemedel => ({
  namn: "Testol 10 mg",
  dosering: "1 x 1",
  forskrivet: "2026-01-01",
  mangd: "100 st",
  dagarsForbrukning: 100,
  hamtningar: ["2026-01-02"],
  narkotikaklassat: false,
  ...delar,
});

describe("dagarMellan / plusDagar", () => {
  it("räknar hela dagar", () => {
    expect(dagarMellan("2026-01-01", "2026-01-31")).toBe(30);
    expect(dagarMellan("2026-01-31", "2026-01-01")).toBe(-30);
  });
  it("adderar dagar över månadsgräns", () => {
    expect(plusDagar("2026-01-30", 5)).toBe("2026-02-04");
  });
});

describe("gapKontroll", () => {
  it("ok när patienten hämtat i tid", () => {
    const l = lakemedel({ hamtningar: ["2026-05-01"], dagarsForbrukning: 90 });
    const r = gapKontroll(l, "2026-07-02");
    expect(r.status).toBe("ok");
    expect(r.forvantadNasta).toBe("2026-07-30");
  });

  it("flaggar gap när uttaget uteblivit längre än tröskeln", () => {
    // senast hämtat 2025-12-15, räcker 90 dagar → förväntat 2026-03-15.
    // Idag 2026-07-02 = 109 dagar senare (> 60).
    const l = lakemedel({ hamtningar: ["2025-12-15"], dagarsForbrukning: 90 });
    const r = gapKontroll(l, "2026-07-02");
    expect(r.status).toBe("gap");
    if (r.status === "gap") {
      expect(r.forvantadNasta).toBe("2026-03-15");
      expect(r.gapDagar).toBe(109);
    }
  });

  it("gränsfall: exakt på tröskeln flaggas inte", () => {
    // förväntat nästa uttag exakt 60 dagar före idag → inte > 60 → ok
    const l = lakemedel({ hamtningar: ["2026-02-02"], dagarsForbrukning: 90 });
    // förväntad nästa: 2026-05-03; idag 2026-07-02 = 60 dagar
    const r = gapKontroll(l, "2026-07-02");
    expect(r.status).toBe("ok");
  });
});

describe("uttagsmonster", () => {
  it("ok med ett enda uttag", () => {
    expect(uttagsmonster(lakemedel({})).status).toBe("ok");
  });

  it("flaggar upprepade tidiga uttag för narkotikaklassat preparat", () => {
    // 30 dagars förbrukning men uttag var ~20:e dag, tre intervall
    const l = lakemedel({
      narkotikaklassat: true,
      dagarsForbrukning: 30,
      hamtningar: ["2026-04-01", "2026-04-20", "2026-05-10", "2026-05-30"],
    });
    const r = uttagsmonster(l);
    expect(r.status).toBe("tidiga_uttag");
    if (r.status === "tidiga_uttag") {
      expect(r.antalTidiga).toBe(3);
      expect(r.forvantatIntervall).toBe(30);
    }
  });

  it("flaggar inte samma mönster för icke-narkotikaklassat", () => {
    const l = lakemedel({
      narkotikaklassat: false,
      dagarsForbrukning: 30,
      hamtningar: ["2026-04-01", "2026-04-20", "2026-05-10"],
    });
    expect(uttagsmonster(l).status).toBe("ok");
  });

  it("ett enstaka tidigt uttag flaggas inte (kräver upprepning)", () => {
    const l = lakemedel({
      narkotikaklassat: true,
      dagarsForbrukning: 30,
      hamtningar: ["2026-04-01", "2026-04-15", "2026-05-16"],
    });
    expect(uttagsmonster(l).status).toBe("ok");
  });
});

describe("bevakningStatus", () => {
  const bev = (delar: Partial<Bevakning>): Bevakning => ({
    id: "b1",
    patientId: "p1",
    typ: "remiss",
    till: "Kardiologmottagningen",
    avser: "Arbets-EKG",
    skickad: "2026-05-01",
    svarstidsnormDagar: 30,
    ...delar,
  });

  it("besvarad", () => {
    const r = bevakningStatus(bev({ besvarad: "2026-05-20" }), "2026-07-02");
    expect(r.status).toBe("besvarad");
    if (r.status === "besvarad") expect(r.dagarTillSvar).toBe(19);
  });

  it("försenad räknat mot normen, inte mot innehållet", () => {
    const r = bevakningStatus(bev({}), "2026-07-02");
    expect(r.status).toBe("forsenad");
    if (r.status === "forsenad") {
      expect(r.deadline).toBe("2026-05-31");
      expect(r.dagarForsenad).toBe(32);
    }
  });

  it("väntar när deadline inte passerats", () => {
    const r = bevakningStatus(bev({ skickad: "2026-06-20" }), "2026-07-02");
    expect(r.status).toBe("vantar");
    if (r.status === "vantar") expect(r.dagarKvar).toBe(18);
  });
});

describe("koSortering", () => {
  it("röd före gul före normal, äldst först inom nivå", () => {
    const rader = [
      { id: "n-ny", flagga: "normal" as const, skapad: "2026-07-01" },
      { id: "rod", flagga: "avvikande_krav_bedomning" as const, skapad: "2026-07-01" },
      { id: "gul", flagga: "avvikande_vantat" as const, skapad: "2026-06-28" },
      { id: "n-gammal", flagga: "normal" as const, skapad: "2026-06-20" },
      { id: "utan-flagga", skapad: "2026-06-25" },
    ];
    const sorterad = [...rader].sort(koSortering).map((r) => r.id);
    expect(sorterad).toEqual(["rod", "gul", "n-gammal", "utan-flagga", "n-ny"]);
  });
});

describe("arendeAlderDagar", () => {
  it("aldrig negativ", () => {
    expect(arendeAlderDagar("2026-07-10", "2026-07-02")).toBe(0);
    expect(arendeAlderDagar("2026-06-22", "2026-07-02")).toBe(10);
  });
});
