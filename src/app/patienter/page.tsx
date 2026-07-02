import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { PATIENTER } from "@/data/patients";

export default function PatienterSida() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-3xl font-medium text-ink">Patienter</h1>
        <p className="mt-1 text-sm text-muted">
          {PATIENTER.length} listade i demopanelen · all data syntetisk
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {PATIENTER.map((p) => (
            <li key={p.id}>
              <Link
                href={`/patient/${p.id}`}
                className="block rounded-[13px] border border-line bg-card p-4 shadow-sm transition-all hover:border-brand-line hover:shadow-md"
              >
                <p className="font-medium text-ink">{p.namn}</p>
                <p className="text-[11px] text-faint">
                  {p.alder} år · {p.personnummer}
                </p>
                <p className="mt-1.5 text-xs text-muted">
                  {p.kroniskaDiagnoser.length > 0
                    ? p.kroniskaDiagnoser.join(" · ")
                    : "Inga kroniska diagnoser"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
