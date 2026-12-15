interface TimeUnit {
  unit: Intl.RelativeTimeFormatUnit;
  seconds: number;
}

const TIME_UNITS: TimeUnit[] = [
  { unit: "year", seconds: 31_536_000 },
  { unit: "month", seconds: 2_592_000 },
  { unit: "week", seconds: 604_800 },
  { unit: "day", seconds: 86_400 },
  { unit: "hour", seconds: 3_600 },
  { unit: "minute", seconds: 60 },
  { unit: "second", seconds: 1 },
];

const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const targetMs = new Date(iso).getTime();
  if (Number.isNaN(targetMs)) {
    return iso;
  }

  const diffSeconds = Math.round((targetMs - now.getTime()) / 1000);
  const absSeconds = Math.abs(diffSeconds);

  for (const { unit, seconds } of TIME_UNITS) {
    if (absSeconds >= seconds) {
      const value = Math.trunc(diffSeconds / seconds);
      return rtf.format(value, unit);
    }
  }

  return rtf.format(0, "second");
}
