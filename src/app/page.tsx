"use client";

import { useRouter } from "next/navigation";
import { PERSONAS, useStore } from "@/lib/store";

/**
 * Persona-väljaren: ingen riktig autentisering — en sessionsvariabel som
 * styr vems arbetsyta som visas. Byggd så att en riktig läkare kan klicka
 * runt själv utan att någon sitter bredvid och styr.
 */
export default function PersonaSida() {
  const { valjPersona } = useStore();
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <h1 className="font-display text-4xl font-semibold text-brand">Livora</h1>
      <p className="mt-3 max-w-md text-center text-sm leading-relaxed text-muted">
        En samlad arbetsyta för patientarbetet utan patient i rummet.
        Svensk primärvård, byggd inom regelverket.
      </p>

      <div className="mt-10 grid w-full max-w-xl gap-4 sm:grid-cols-2">
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              valjPersona(p);
              router.push("/inkorg");
            }}
            className="group rounded-[18px] border border-line bg-card p-6 text-left shadow-sm transition-all hover:border-brand-line hover:shadow-md"
          >
            <div className="flex size-10 items-center justify-center rounded-[10px] bg-brand-soft font-display text-lg font-semibold text-brand">
              {p.namn.replace("Dr. ", "").charAt(0)}
            </div>
            <p className="mt-3 font-medium text-ink">{p.namn}</p>
            <p className="text-xs text-muted">{p.titel}</p>
            <p className="text-xs text-muted">{p.klinik}</p>
            <p className="mt-3 text-xs font-medium text-brand-2 opacity-0 transition-opacity group-hover:opacity-100">
              Öppna arbetsytan →
            </p>
          </button>
        ))}
      </div>

      <p className="mt-10 max-w-lg text-center text-[11px] leading-relaxed text-faint">
        All patientdata är syntetisk och deterministisk. Integrationer mot
        journalsystem, 1177 och Försäkringskassan är simulerade. Inga
        AI-anrop sker i demot — allt ”genererat” innehåll är förförfattat och
        märkt som ogranskat tills en läkare bekräftat det.
      </p>
    </div>
  );
}
