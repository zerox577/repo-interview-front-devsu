import { DateFormatPipe } from './date-format.pipe';

describe('DateFormatPipe', () => {
  const pipe = new DateFormatPipe();

  it('should format ISO date to YYYY-MM-DD', () => {
    expect(pipe.transform('2026-05-28T00:00:00.000Z')).toBe('2026-05-28');
  });

  it('should return empty string for null', () => {
    expect(pipe.transform(null)).toBe('');
  });

  it('should return empty string for undefined', () => {
    expect(pipe.transform(undefined)).toBe('');
  });

  it('should return raw value for invalid date', () => {
    expect(pipe.transform('not-a-date')).toBe('not-a-date');
  });
});
