/**
 * Tillståndsmärkning enligt designsystemets hårda regel:
 * amber = modellgenererat/ogranskat utkast, grönt = bekräftat av kliniker.
 * Grönt är aldrig dekoration.
 */
export function StateBadge({
  state,
  labelDraft = "Utkast · AI-genererat",
  labelConfirmed = "Bekräftat av läkare",
}: {
  state: "utkast" | "bekraftad";
  labelDraft?: string;
  labelConfirmed?: string;
}) {
  if (state === "bekraftad") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-verified-soft px-2.5 py-0.5 text-xs font-medium text-verified">
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
          <path
            d="M1.5 5.5 4 8l4.5-6"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {labelConfirmed}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-unverified-soft px-2.5 py-0.5 text-xs font-medium text-unverified">
      <span className="size-1.5 rounded-full bg-unverified" aria-hidden />
      {labelDraft}
    </span>
  );
}
