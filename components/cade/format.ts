const timeZone = "America/Sao_Paulo";
const time = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone });
const day = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", timeZone });
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone });
const DAY_MS = 86_400_000;

export const formatTime = (iso: string) => time.format(new Date(iso));

/** "Hoje", "Ontem", "Amanhã" ou a data por extenso. */
export function formatDay(iso: string) {
  const key = dayKey.format(new Date(iso));
  const relative = (offset: number) => dayKey.format(new Date(Date.now() + offset * DAY_MS));
  if (key === relative(0)) return "Hoje";
  if (key === relative(-1)) return "Ontem";
  if (key === relative(1)) return "Amanhã";
  const text = day.format(new Date(iso));
  return text.charAt(0).toUpperCase() + text.slice(1);
}
