import { Pipe, PipeTransform } from '@angular/core';

/**
 * Converts a date string or Date object to a relative time string.
 *
 * Usage:
 *   {{ someDate | timeAgo }}  → "2 hours ago", "3 days ago", "just now"
 */
@Pipe({
  name: 'timeAgo',
  standalone: true,
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string {
    if (!value) return '';

    const date = value instanceof Date ? value : new Date(value);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 0) return 'in the future';
    if (seconds < 30) return 'just now';

    const intervals: [number, string][] = [
      [31536000, 'year'],
      [2592000, 'month'],
      [604800, 'week'],
      [86400, 'day'],
      [3600, 'hour'],
      [60, 'minute'],
      [1, 'second'],
    ];

    for (const [secondsInUnit, unitName] of intervals) {
      const count = Math.floor(seconds / secondsInUnit);
      if (count >= 1) {
        return `${count} ${unitName}${count > 1 ? 's' : ''} ago`;
      }
    }

    return 'just now';
  }
}
