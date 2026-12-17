export const CAREER_START_YEAR = 2024;
export const CAREER_START_MONTH = 7; // July 2024 (1-indexed)

export function parseIsoDateParts(isoDate: string): { year: number; month: number } {
  const parts = isoDate.split('-');
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  if (!Number.isFinite(year) || !Number.isFinite(month) || month < 1 || month > 12) {
    throw new Error(`Invalid ISO date string: "${isoDate}"`);
  }
  return { year, month };
}

/**
 * Computes rounded-down half-year experience text from July 2024
 * using a deterministic build-time date so SSR and hydration never drift.
 */
export function computeExperienceYears(buildDateIso: string): number {
  const { year, month } = parseIsoDateParts(buildDateIso);
  const totalMonths = Math.max(
    0,
    (year - CAREER_START_YEAR) * 12 + (month - CAREER_START_MONTH) + 1,
  );
  const exactYears = totalMonths / 12;
  return Math.floor(exactYears * 2) / 2;
}

export function formatExperienceLabel(buildDateIso: string): string {
  const rounded = computeExperienceYears(buildDateIso);
  if (rounded < 0.5) {
    return '<0.5 years';
  }
  const value = Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1);
  return `${value}+ years`;
}
