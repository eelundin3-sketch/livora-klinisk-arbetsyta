"use client";

/**
 * Klientstate för demot. Ingen backend — en sidladdning nollställer allt,
 * vilket är avsiktligt: samma demo ska kunna köras två gånger i rad med
 * identiskt resultat.
 */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEMO_IDAG } from "./demo-date";

export interface Persona {
  id: string;
  namn: string;
  titel: string;
  klinik: string;
}

export const PERSONAS: Persona[] = [
  {
    id: "anna",
    namn: "Dr. Anna Werner",
    titel: "Specialist i allmänmedicin",
    klinik: "Björkhagens vårdcentral",
  },
  {
    id: "erik",
    namn: "Dr. Erik Sandell",
    titel: "ST-läkare, allmänmedicin",
    klinik: "Björkhagens vårdcentral",
  },
];

export interface JournalRad {
  id: string;
  patientId: string;
  datum: string;
  text: string;
  /** Grön = klinikern har bekräftat; journalrader skapas alltid av en bekräftad handling. */
  kalla: "bekraftad_handling";
}

export interface UtkorgMeddelande {
  id: string;
  patientId: string;
  kanal: "1177" | "brev";
  text: string;
  skickat: string;
}

export type ArendeStatus = "oppen" | "klar";

export interface KlarMarkering {
  status: ArendeStatus;
  /** Kort beskrivning av vad som gjordes, för kvittensraden. */
  atgard?: string;
}

interface Store {
  idag: string;
  persona: Persona | null;
  valjPersona: (p: Persona) => void;
  arendeStatus: Record<string, KlarMarkering>;
  markeraKlar: (arendeId: string, atgard: string) => void;
  journal: JournalRad[];
  skrivJournalRad: (patientId: string, text: string) => void;
  utkorg: UtkorgMeddelande[];
  skickaMeddelande: (
    patientId: string,
    kanal: "1177" | "brev",
    text: string,
  ) => void;
  /** Klonade anteckningsutkast per patient (Hakan-funktionen). */
  klonadeUtkast: Record<string, { rubrik: string; text: string; datum: string }[]>;
  klonaAnteckning: (patientId: string, rubrik: string, text: string) => void;
}

const StoreContext = createContext<Store | null>(null);

let nastaId = 1;
const nyttId = (prefix: string) => `${prefix}-${nastaId++}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [arendeStatus, setArendeStatus] = useState<Record<string, KlarMarkering>>({});
  const [journal, setJournal] = useState<JournalRad[]>([]);
  const [utkorg, setUtkorg] = useState<UtkorgMeddelande[]>([]);
  const [klonadeUtkast, setKlonadeUtkast] = useState<
    Record<string, { rubrik: string; text: string; datum: string }[]>
  >({});

  const valjPersona = useCallback((p: Persona) => setPersona(p), []);

  const markeraKlar = useCallback((arendeId: string, atgard: string) => {
    setArendeStatus((s) => ({ ...s, [arendeId]: { status: "klar", atgard } }));
  }, []);

  const skrivJournalRad = useCallback((patientId: string, text: string) => {
    setJournal((j) => [
      ...j,
      {
        id: nyttId("j"),
        patientId,
        datum: DEMO_IDAG,
        text,
        kalla: "bekraftad_handling",
      },
    ]);
  }, []);

  const skickaMeddelande = useCallback(
    (patientId: string, kanal: "1177" | "brev", text: string) => {
      setUtkorg((u) => [
        ...u,
        { id: nyttId("m"), patientId, kanal, text, skickat: DEMO_IDAG },
      ]);
    },
    [],
  );

  const klonaAnteckning = useCallback(
    (patientId: string, rubrik: string, text: string) => {
      setKlonadeUtkast((k) => ({
        ...k,
        [patientId]: [
          ...(k[patientId] ?? []),
          { rubrik, text, datum: DEMO_IDAG },
        ],
      }));
    },
    [],
  );

  const value = useMemo(
    () => ({
      idag: DEMO_IDAG,
      persona,
      valjPersona,
      arendeStatus,
      markeraKlar,
      journal,
      skrivJournalRad,
      utkorg,
      skickaMeddelande,
      klonadeUtkast,
      klonaAnteckning,
    }),
    [
      persona,
      valjPersona,
      arendeStatus,
      markeraKlar,
      journal,
      skrivJournalRad,
      utkorg,
      skickaMeddelande,
      klonadeUtkast,
      klonaAnteckning,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore måste användas inom StoreProvider");
  return ctx;
}
