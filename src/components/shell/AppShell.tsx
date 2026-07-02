"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useStore } from "@/lib/store";

const NAV = [
  { href: "/inkorg", etikett: "Inkorg" },
  { href: "/bevakning", etikett: "Bevakning" },
  { href: "/patienter", etikett: "Patienter" },
];

/**
 * Skalet: smal sidopanel, topprad med persona och demo-banner.
 * En enda arbetsyta — inga flikar per ärendetyp.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const { persona, utkorg } = useStore();
  const pathname = usePathname();
  const router = useRouter();

  // Demot kräver en vald persona — utan den skickas man till väljaren.
  useEffect(() => {
    if (!persona) router.replace("/");
  }, [persona, router]);

  if (!persona) return null;

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 shrink-0 flex-col border-r border-line bg-sidebar px-4 py-6">
        <Link href="/inkorg" className="px-2 font-display text-xl font-semibold text-brand">
          Livora
        </Link>
        <p className="mt-0.5 px-2 text-[11px] text-muted">Klinisk arbetsyta · demo</p>
        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map((n) => {
            const aktiv = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-[10px] px-3 py-2 text-sm transition-colors ${
                  aktiv
                    ? "bg-brand font-medium text-white shadow-sm"
                    : "text-ink-2 hover:bg-line-2"
                }`}
              >
                {n.etikett}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3">
          {utkorg.length > 0 && (
            <div className="rounded-[13px] border border-line bg-card p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Utkorg
              </p>
              <p className="mt-1 text-xs text-ink-2">
                {utkorg.length === 1
                  ? "1 meddelande skickat"
                  : `${utkorg.length} meddelanden skickade`}
              </p>
            </div>
          )}
          <div className="rounded-[13px] border border-line bg-card p-3">
            <p className="text-xs font-medium text-ink">{persona.namn}</p>
            <p className="text-[11px] text-muted">{persona.titel}</p>
            <p className="text-[11px] text-muted">{persona.klinik}</p>
            <Link href="/" className="mt-2 inline-block text-[11px] text-brand-2 underline">
              Byt läkare
            </Link>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-line bg-card px-8 py-2">
          <p className="text-[11px] text-muted">
            <span className="font-semibold text-unverified">Demo</span> · all
            patientdata är syntetisk · journal- och 1177-integrationer är
            simulerade · dagens datum i demot: 2 juli 2026
          </p>
        </div>
        <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
