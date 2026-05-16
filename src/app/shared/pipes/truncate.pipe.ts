import { Pipe, PipeTransform } from '@angular/core';

/**
 * Truncates a string to a specified length and appends a suffix.
 *
 * Usage:
 *   {{ 'A very long string' | truncate:10 }}         → "A very lon…"
 *   {{ 'A very long string' | truncate:10:'...' }}    → "A very lon..."
 */
@Pipe({
  name: 'truncate',
  standalone: true,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 50, suffix = '…'): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit).trimEnd() + suffix;
  }
}
