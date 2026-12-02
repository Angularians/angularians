/** The weekly collection's schedule, in UTC: `cron` in `.github/workflows/collect.yml` (Mondays). */
const COLLECT_WEEKDAY = 1
const COLLECT_HOUR = 3
const COLLECT_MINUTE = 17
const MINUTE = 60_000
const DAY_MINUTES = 24 * 60

/** Time until the next collection starts: "4d 3h", "5h 20m", "20m", "1m". */
export function untilNextCollection(now: Date): string {
  const daysAhead = (COLLECT_WEEKDAY - now.getUTCDay() + 7) % 7
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysAhead, COLLECT_HOUR, COLLECT_MINUTE)
  const target = next > now.getTime() ? next : next + 7 * DAY_MINUTES * MINUTE
  const minutes = Math.ceil((target - now.getTime()) / MINUTE)
  const days = Math.floor(minutes / DAY_MINUTES)
  const hours = Math.floor(minutes / 60) % 24
  if (days) return `${days}d ${hours}h`
  return hours ? `${hours}h ${minutes % 60}m` : `${minutes}m`
}
