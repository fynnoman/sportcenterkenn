import { SITE_PHONE, EXTERNAL_LINKS } from "../lib/site";

type Action = {
  label: string;
  href: string;
  external?: boolean;
  style?: "primary" | "whatsapp" | "phone";
};
type Price = { label: string; value: string };
type Row = {
  tag: string;
  title: string;
  body: string;
  prices?: Price[];
  actions: Action[];
};

const rows: Row[] = [
  {
    tag: "01",
    title: "Tennis & Soccer",
    body:
      "Buchung direkt per WhatsApp oder telefonisch. Wir prüfen live, welcher Platz frei ist und reservieren dich ein.",
    prices: [
      { label: "Soccer", value: "70 € / h" },
      { label: "Tennis outdoor", value: "20 € / h" },
      { label: "Tennis indoor", value: "30 € / h" },
    ],
    actions: [
      {
        label: "WhatsApp schreiben",
        href: SITE_PHONE.whatsapp,
        external: true,
        style: "whatsapp",
      },
      {
        label: SITE_PHONE.label,
        href: `tel:${SITE_PHONE.tel}`,
        style: "phone",
      },
    ],
  },
  {
    tag: "02",
    title: "Padel",
    body:
      "Padel buchst du online über Circle Square beim Mosel Racket Club. Verfügbarkeit und Slots siehst du direkt im Kalender.",
    actions: [
      {
        label: "Padel online buchen →",
        href: EXTERNAL_LINKS.padelBooking,
        external: true,
        style: "primary",
      },
    ],
  },
  {
    tag: "03",
    title: "BattleKart",
    body:
      "Sessions werden online über die offizielle BattleKart-Seite gebucht. Termine, Verfügbarkeit und Preise findest du dort.",
    actions: [
      {
        label: "Zur BattleKart-Seite →",
        href: EXTERNAL_LINKS.battlekart,
        external: true,
        style: "primary",
      },
    ],
  },
  {
    tag: "04",
    title: "Pizza-Bar",
    body:
      "Karte, Öffnungszeiten und Reservierung laufen direkt über die Pizza-Bar. Für größere Gruppen lohnt sich eine Vorreservierung.",
    actions: [
      {
        label: "pizzabarkenn.de →",
        href: EXTERNAL_LINKS.pizzabar,
        external: true,
        style: "primary",
      },
    ],
  },
];

function actionClass(style: Action["style"]) {
  if (style === "whatsapp") return "btn btn-whatsapp";
  if (style === "phone") return "btn btn-secondary";
  return "btn btn-primary";
}

export default function WieBucheIch() {
  return (
    <section id="buchen" className="relative bg-bg py-16 md:py-28 px-5 md:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="rule-brand" />
              <span className="h-eyebrow uppercase tracking-[0.14em] text-brand font-semibold">
                Buchung
              </span>
            </div>
            <h2 className="text-[34px] sm:text-[42px] md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.05] max-w-[720px]">
              Wie buche ich?
            </h2>
          </div>
          <p className="text-[14.5px] md:text-[16px] text-ink-2 max-w-[400px]">
            Jede Aktivität hat ihren eigenen Weg zur Reservierung. So kommst
            du am schnellsten zu deinem Platz oder deiner Session.
          </p>
        </div>

        <div
          role="note"
          aria-label="Stornierungsbedingungen"
          className="mb-4 md:mb-5 rounded-[20px] md:rounded-[22px] border-2 border-brand bg-brand-tint p-5 md:p-8 flex flex-col md:flex-row md:items-start gap-4 md:gap-7"
        >
          <div className="flex items-center gap-3 md:block shrink-0">
            <span className="inline-flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-full bg-brand text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 md:h-7 md:w-7"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9.5" />
                <path d="M12 7v5.5l3.5 2" />
              </svg>
            </span>
            <span className="md:hidden text-[13px] uppercase tracking-[0.14em] text-brand font-semibold">
              Wichtig
            </span>
          </div>
          <div className="flex-1">
            <span className="hidden md:block text-[14px] uppercase tracking-[0.14em] text-brand font-semibold mb-1">
              Wichtig
            </span>
            <h3 className="text-[22px] md:text-[30px] font-semibold tracking-[-0.02em] leading-tight text-brand-ink">
              Stornierung bis 48 Stunden vor Beginn
            </h3>
            <ul className="mt-4 space-y-3 text-[16px] md:text-[18px] leading-[1.5] text-ink">
              <li className="flex gap-3">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-brand" />
                <span>
                  Du kannst deine Buchung bis spätestens{" "}
                  <strong className="font-semibold">48 Stunden vor Beginn</strong>{" "}
                  kostenfrei absagen. Danach ist eine Stornierung nicht mehr
                  möglich.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-brand" />
                <span>
                  Kurzfristige Buchungen, deren Termin in weniger als 48
                  Stunden beginnt, sind{" "}
                  <strong className="font-semibold">verbindlich</strong> und
                  können nicht storniert werden.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-3 md:gap-4">
          {rows.map((r) => (
            <div
              key={r.tag}
              className="rounded-[20px] md:rounded-[22px] bg-white p-5 md:p-8 flex flex-col"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-[13px] md:text-[14px] uppercase tracking-[0.14em] text-brand font-semibold tabular-nums">
                  {r.tag}
                </span>
                <h3 className="text-[20px] md:text-[26px] font-semibold tracking-[-0.02em] leading-tight">
                  {r.title}
                </h3>
              </div>
              <p className="mt-4 text-[14.5px] md:text-[15.5px] leading-[1.55] text-ink-2">
                {r.body}
              </p>
              {r.prices && r.prices.length > 0 && (
                <ul className="mt-5 divide-y divide-line rounded-[14px] border border-line overflow-hidden">
                  {r.prices.map((p) => (
                    <li
                      key={p.label}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <span className="text-[13.5px] md:text-[14px] text-ink-2">
                        {p.label}
                      </span>
                      <span className="text-[14px] md:text-[15px] font-semibold text-ink tabular-nums">
                        {p.value}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {r.actions.length > 0 && (
                <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3">
                  {r.actions.map((a) => (
                    <a
                      key={a.label}
                      href={a.href}
                      {...(a.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className={`${actionClass(a.style)} !h-11 sm:!h-10 !px-5 sm:!px-5 !text-[14.5px] sm:!text-[14px] w-full sm:w-auto`}
                    >
                      {a.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
