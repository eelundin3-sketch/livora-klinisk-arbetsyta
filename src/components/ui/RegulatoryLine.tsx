/**
 * "Regulatorisk gräns" — en rad längst ner i varje åtgärdspanel som säger
 * vad systemet medvetet INTE gör. Gränsen ska synas i UI:t, inte bara
 * sägas i pitchen.
 */
export function RegulatoryLine({ text }: { text: string }) {
  return (
    <p className="mt-4 flex items-start gap-2 border-t border-line-2 pt-3 text-xs leading-relaxed text-muted">
      <svg
        className="mt-0.5 shrink-0"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        aria-hidden
      >
        <rect
          x="1"
          y="1"
          width="10"
          height="10"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M6 3.5v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="6" cy="8.6" r="0.8" fill="currentColor" />
      </svg>
      <span>
        <span className="font-semibold text-ink-2">Regulatorisk gräns:</span>{" "}
        {text}
      </span>
    </p>
  );
}
