/** Áfakulcsok, amiket a választóban felkínálunk. 0 = áfamentes / AAM. */
export const VAT_RATES = [27, 18, 5, 0] as const;

export function vatRateLabel(rate: number) {
  return rate === 0 ? "Áfamentes (0%)" : `${rate}%`;
}

/** Számla: nettóból számolt áfa. */
export function vatFromNet(net: number, rate: number) {
  return Math.round((net * rate) / 100);
}

/** Kiadás: bruttóban lévő áfa (amit levonhatsz). */
export function vatFromGross(gross: number, rate: number) {
  return Math.round((gross * rate) / (100 + rate));
}

const huf = new Intl.NumberFormat("hu-HU", {
  style: "currency",
  currency: "HUF",
  maximumFractionDigits: 0,
});

export function formatFt(amount: number) {
  return huf.format(amount);
}

/** "2026-12-11" → "2026. 12. 11." */
export function formatDate(isoDate: string | null | undefined) {
  if (!isoDate) return "–";
  const [y, m, d] = isoDate.split("-");
  return `${y}. ${m}. ${d}.`;
}

const monthNames = [
  "január", "február", "március", "április", "május", "június",
  "július", "augusztus", "szeptember", "október", "november", "december",
];

/** "2026-12" → "2026. december" */
export function formatMonth(yearMonth: string) {
  const [y, m] = yearMonth.split("-");
  return `${y}. ${monthNames[Number(m) - 1]}`;
}

/** A mai nap magyar idő szerint, "2026-12-11" formában. Csak szerveren, kéréskor hívd. */
export function todayInHungary() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Budapest" }).format(new Date());
}
