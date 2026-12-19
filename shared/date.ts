export const TZ = "America/Vancouver";
export function localDay(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
export function dayDate(day: string) {
  return new Date(`${day}T12:00:00Z`);
}
export function validDay(day: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    !isNaN(+dayDate(day)) &&
    dayDate(day).toISOString().slice(0, 10) === day
  );
}
export function shiftDay(day: string, n: number) {
  const d = dayDate(day);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export type CalendarDatePair = { fa: string; gregorian: string };
export function calendarDatePair(value: Date | string, options: Intl.DateTimeFormatOptions): CalendarDatePair {
  const d = typeof value === "string" ? new Date(value) : value;
  return {
    fa: new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", options).format(d),
    gregorian: new Intl.DateTimeFormat("fa-IR-u-ca-gregory-nu-arabext", options).format(d),
  };
}
export function calendarRangePair(start: string, end: string | null | undefined, options: Intl.DateTimeFormatOptions, endOptions = options): CalendarDatePair {
  const a = calendarDatePair(start, options);
  if (!end) return a;
  const b = calendarDatePair(end, endOptions);
  return {fa: a.fa + " تا " + b.fa, gregorian: a.gregorian + " تا " + b.gregorian};
}
export function dateLabels(day: string) {
  const d = dayDate(day),
    tz = { timeZone: "UTC" };
  return {
    ...calendarDatePair(d, { ...tz, day: "numeric", month: "long", year: "numeric" }),
    faDay: new Intl.DateTimeFormat("fa-IR", { ...tz, weekday: "long" }).format(
      d,
    ),
    faNumber: new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      ...tz,
      day: "numeric",
    }).format(d),
    faMonth: new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      ...tz,
      month: "long",
    }).format(d),
    en: new Intl.DateTimeFormat("en-CA", {
      ...tz,
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(d),
  };
}
export function due(now: Date) {
  const h = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    hour: "2-digit",
    hourCycle: "h23",
  }).format(now);
  return h === "08";
}
// Retry slots are bounded to four morning attempts in local time. The cron
// checks every 10 minutes so deployment propagation cannot miss a whole slot.
export function morningSlot(now: Date): string | null {
  const h = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "2-digit", hourCycle: "h23" }).format(now);
  return ["08", "09", "10", "11"].includes(h) ? h : null;
}
export function occurrenceStatus(
  occ: { start: string; end: string }[],
  now = new Date(),
) {
  if (occ.some((x) => +new Date(x.start) <= +now && +new Date(x.end) >= +now))
    return "ongoing";
  return occ.some((x) => +new Date(x.start) > +now) ? "upcoming" : "finished";
}

// Cloudflare cron is UTC; gate each hour against Vancouver local time.
export function refreshSlot(now:Date):string|null {const hour=new Intl.DateTimeFormat("en-US",{timeZone:TZ,hour:"2-digit",hourCycle:"h23"}).format(now);return Number(hour)%3===0?hour:null;}
