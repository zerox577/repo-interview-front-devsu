import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateFormat',
  standalone: true,
})
/**
 * Transforms an ISO date string to YYYY-MM-DD format using UTC methods.
 * Used by the table component to display date_release and date_revision columns.
 *
 * - null / undefined → empty string
 * - Invalid date string → returns the raw value
 */
export class DateFormatPipe implements PipeTransform {
  /**
   * @param value - ISO date string, null, or undefined
   * @returns Formatted date string or the raw value if unparseable
   */
  transform(value: string | null | undefined): string {
    if (!value) return '';
    const date = new Date(value);
    if (isNaN(date.getTime())) return value;
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
