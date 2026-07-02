import type { Arende } from "@/lib/types";
import { MeddelandePanel } from "./MeddelandePanel";
import { ProvsvarPanel } from "./ProvsvarPanel";
import { ReceptPanel } from "./ReceptPanel";
import { RemissPanel } from "./RemissPanel";
import { SjukintygPanel } from "./SjukintygPanel";

/** Väljer rätt åtgärdspanel för ärendetypen — inline i kön, aldrig en ny sida. */
export function ArendePanel({ arende }: { arende: Arende }) {
  switch (arende.typ) {
    case "provsvar":
      return <ProvsvarPanel arende={arende} />;
    case "recept":
      return <ReceptPanel arende={arende} />;
    case "sjukintyg":
      return <SjukintygPanel arende={arende} />;
    case "remiss":
      return <RemissPanel arende={arende} />;
    case "meddelande":
      return <MeddelandePanel arende={arende} />;
  }
}
