import { describe, expect, it } from 'vitest';
import { computeExperienceYears, formatExperienceLabel } from '../lib/experience';

describe('experience calculation from July 2024', () => {
  it('computes 2.5+ years in December 2026', () => {
    expect(computeExperienceYears('2026-12-18')).toBe(2.5);
    expect(formatExperienceLabel('2026-12-18')).toBe('2.5+ years');
  });

  it('rounds down to nearest half year accurately across boundaries', () => {
    expect(formatExperienceLabel('2024-07-15')).toBe('<0.5 years');
    expect(formatExperienceLabel('2025-01-10')).toBe('0.5+ years');
    expect(formatExperienceLabel('2025-06-30')).toBe('1+ years');
    expect(formatExperienceLabel('2026-06-30')).toBe('2+ years');
    expect(formatExperienceLabel('2027-06-30')).toBe('3+ years');
  });
});
