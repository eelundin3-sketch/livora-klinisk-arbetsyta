import type { RemissMottagare, SbarUtkast } from "@/lib/types";

/**
 * SBAR-utkast per mottagande specialitet för Birgitta Ström (p9).
 *
 * Samma signerade besöksanteckning, tre olika urval. Urvalet styrs av en
 * regeluppsättning kliniken definierat per mottagare i förväg — inte av att
 * systemet bedömer vad som är medicinskt relevant. Det som utelämnats
 * redovisas öppet, med regeln som orsak.
 *
 * Förförfattat innehåll: demot använder inga live-modellanrop.
 */
export const SBAR_UTKAST: Record<RemissMottagare, SbarUtkast> = {
  kardiologi: {
    mottagare: "kardiologi",
    situation:
      "66-årig kvinna med ansträngningsutlöst retrosternalt tryck sedan ca 1 månad. Remitteras för arbetsprov och kardiologisk bedömning.",
    bakgrund:
      "Hypertoni, behandlad med enalapril 10 mg x 1. BT vid besök 148/88. Ingen tidigare känd hjärtsjukdom. Aldrig rökt. Far avled i hjärtinfarkt vid 71 års ålder.",
    aktuellt:
      "Tryck retrosternalt vid ansträngning (trappgång, promenad i uppförsbacke), släpper i vila efter ca 5 minuter. Ingen utstrålning, ingen dyspné i vila. Vilo-EKG på vårdcentralen: sinusrytm, inga ST-förändringar.",
    rekommendation:
      "Arbetsprov samt ställningstagande till vidare ischemiutredning. Patienten är informerad om att söka akut vid vilosmärta.",
    utelamnat: [
      "Hudförändring vä underben — egen remiss till dermatologi (klinikregel: hudfynd utan kardiell relevans ingår inte)",
      "Sorgereaktion och sömnsvårigheter — följs på vårdcentralen (klinikregel: psykosocial anamnes ingår inte i kardiologremiss utan kardiell koppling)",
    ],
  },
  dermatologi: {
    mottagare: "dermatologi",
    situation:
      "66-årig kvinna med pigmenterad hudförändring vänster underben. Remitteras för dermatoskopisk bedömning.",
    bakgrund:
      "Ingen tidigare hudmalignitet. Ljus hudtyp. Ingen ärftlighet för melanom enligt patienten.",
    aktuellt:
      "8 mm pigmenterad lesion vänster underben, oregelbunden kant och färgskiftning, enligt patienten tillkommen eller förändrad senaste året. Ingen klåda, ingen blödning.",
    rekommendation: "Dermatoskopi och ställningstagande till excision.",
    utelamnat: [
      "Ansträngningsutlöst bröstsmärta — egen remiss till kardiologi (klinikregel: kardiell utredning ingår inte i hudremiss)",
      "Sorgereaktion och sömnsvårigheter — följs på vårdcentralen (klinikregel: psykosocial anamnes ingår inte i hudremiss)",
      "Blodtrycksuppgifter och EKG-fynd (klinikregel: ingår inte i hudremiss)",
    ],
  },
  psykiatri: {
    mottagare: "psykiatri",
    situation:
      "66-årig kvinna med oro, insomningssvårigheter och nedstämdhet efter makens bortgång i februari. Remitteras för bedömning av fördjupad sorgereaktion.",
    bakgrund:
      "Tidigare psykiskt väsentligen frisk. Erbjuden kuratorskontakt i mars, avböjde då. Bor ensam sedan makens död, vuxen dotter på annan ort.",
    aktuellt:
      "Insomningssvårigheter, tidigt uppvaknande kring kl 04, oro dagtid samt nedstämdhet vissa dagar. Förnekar suicidtankar. Klarar vardagliga rutiner men har dragit sig undan socialt.",
    rekommendation:
      "Bedömning avseende fördjupad sorgereaktion/depression och ställningstagande till behandlingsinsats. Uppföljning bokad på vårdcentralen om 4 veckor.",
    utelamnat: [
      "Ansträngningsutlöst bröstsmärta — egen remiss till kardiologi (klinikregel: somatiska utredningsfynd utan psykiatrisk relevans ingår inte)",
      "Hudförändring vä underben — egen remiss till dermatologi (klinikregel: ingår inte i psykiatriremiss)",
    ],
  },
};

export const MOTTAGAR_ETIKETT: Record<RemissMottagare, string> = {
  kardiologi: "Kardiologi",
  dermatologi: "Dermatologi",
  psykiatri: "Psykiatri",
};
