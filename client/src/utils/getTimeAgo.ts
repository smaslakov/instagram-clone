import {
  SECONDS_IN_DAYS,
  SECONDS_IN_HOURS,
  SECONDS_IN_MINUTES,
  SECONDS_IN_MONTHS,
  SECONDS_IN_YEARS,
} from '@/constants';

type TimeFormat = 'short' | 'verbose';

export function getTimeAgo(
  createdAt: Date,
  format: TimeFormat = 'short',
): string {
  const now = new Date();
  const elapsedSeconds = Math.floor(
    (now.getTime() - createdAt.getTime()) / 1000,
  );

  if (format === 'short') {
    if (elapsedSeconds < SECONDS_IN_MINUTES) return `${elapsedSeconds}s`;
    if (elapsedSeconds < SECONDS_IN_HOURS)
      return `${Math.floor(elapsedSeconds / SECONDS_IN_MINUTES)}m`;
    if (elapsedSeconds < SECONDS_IN_DAYS)
      return `${Math.floor(elapsedSeconds / SECONDS_IN_HOURS)}h`;
    return `${Math.floor(elapsedSeconds / SECONDS_IN_DAYS)}d`;
  }
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (elapsedSeconds < SECONDS_IN_MINUTES)
    return formatter.format(-elapsedSeconds, 'second');
  if (elapsedSeconds < SECONDS_IN_HOURS)
    return formatter.format(
      -Math.floor(elapsedSeconds / SECONDS_IN_MINUTES),
      'minute',
    );
  if (elapsedSeconds < SECONDS_IN_DAYS)
    return formatter.format(
      -Math.floor(elapsedSeconds / SECONDS_IN_HOURS),
      'hour',
    );
  if (elapsedSeconds < SECONDS_IN_MONTHS)
    return formatter.format(
      -Math.floor(elapsedSeconds / SECONDS_IN_DAYS),
      'day',
    );
  if (elapsedSeconds < SECONDS_IN_YEARS)
    return formatter.format(
      -Math.floor(elapsedSeconds / SECONDS_IN_MONTHS),
      'month',
    );
  return formatter.format(
    -Math.floor(elapsedSeconds / SECONDS_IN_YEARS),
    'year',
  );
}
