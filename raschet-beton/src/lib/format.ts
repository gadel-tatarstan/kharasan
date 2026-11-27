import { getUnits, numLocale } from './i18n';

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const MM_PER_INCH = 25.4;
const MM2_PER_FT2 = 92903.04;
const MM3_PER_YD3 = 764554857.984;

const isMetric = () => getUnits() === 'metric';

const grouped = (v: number, digits = 0): string =>
  v
    .toLocaleString(numLocale(), {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })
    .replace(/\u00a0/g, ' ');

/** Length in the chosen unit: full millimetres, or inches with a short fraction. */
export const fmtMm = (mm: number): string => {
  if (isMetric()) return grouped(Math.round(mm));
  const inches = mm / MM_PER_INCH;
  const digits = Math.abs(inches) < 10 ? 2 : 1;
  return inches
    .toLocaleString(numLocale(), { maximumFractionDigits: digits })
    .replace(/\u00a0/g, ' ');
};

export const fmtM2 = (mm2: number): string => {
  if (!isMetric()) {
    const v = mm2 / MM2_PER_FT2;
    return grouped(v, v < 1 ? 3 : 2);
  }
  const v = mm2 / 1e6;
  return grouped(v, v < 1 ? 3 : 2);
};

/** Compact metres (feet) for the scene footprint, e.g. 4,6 × 12,35. */
export const fmtSize = (mm: number): string => {
  const v = isMetric() ? mm / 1000 : mm / 304.8;
  return v.toLocaleString(numLocale(), { maximumFractionDigits: 2 }).replace(/\u00a0/g, ' ');
};

export const fmtM3 = (mm3: number): string => {
  if (!isMetric()) {
    const v = mm3 / MM3_PER_YD3;
    const digits = v < 0.1 ? 3 : 2;
    return grouped(v, digits);
  }
  const v = mm3 / 1e9;
  return grouped(v, v < 0.1 ? 3 : 2);
};

/** Unit labels that follow the chosen measurement system. */
export const unitLen = (): string => (isMetric() ? 'мм' : 'in');
export const unitArea = (): string => (isMetric() ? 'м²' : 'ft²');
export const unitVolume = (): string => (isMetric() ? 'м³' : 'yd³');
export const unitSize = (): string => (isMetric() ? 'м' : 'ft');

/** A length as it is typed into a field, converted to internal millimetres. */
export const toMm = (value: number): number => (isMetric() ? value : value * MM_PER_INCH);

/**
 * Internal millimetres as the number shown in an editable field.
 *
 * Millimetres are always whole on screen: imperial input converts to fractional
 * mm, but a tenth of a millimetre is noise on a construction plan. Inches keep
 * their fraction — a whole inch is 25.4 mm, far too coarse for a formwork size.
 */
export const toDisplayLen = (mm: number): number =>
  isMetric() ? Math.round(mm) : mm / MM_PER_INCH;

/** Stepper size in display units, rounded to something usable in that system. */
export const stepDisplay = (stepMm: number): number => {
  if (isMetric()) return stepMm;
  const inches = stepMm / MM_PER_INCH;
  return Math.max(0.5, Math.round(inches * 2) / 2);
};

/** A single length in the natural unit of the system: mm/m or in/ft. */
export const fmtLenUnit = (mm: number): string => {
  if (isMetric()) {
    if (Math.abs(mm) >= 1000) return `${(mm / 1000).toLocaleString(numLocale(), { maximumFractionDigits: 2 })} м`;
    return `${Math.round(mm)} мм`;
  }
  if (Math.abs(mm) >= 304.8) return `${(mm / 304.8).toLocaleString(numLocale(), { maximumFractionDigits: 1 })} ft`;
  return `${(mm / MM_PER_INCH).toLocaleString(numLocale(), { maximumFractionDigits: 2 })} in`;
};

/** A "min … max" range for messages, in the active units. */
export const fmtLenRange = (minMm: number, maxMm: number): string => {
  if (isMetric()) {
    const max = maxMm >= 1000 ? `${(maxMm / 1000).toLocaleString(numLocale())} м` : `${maxMm} мм`;
    return `${Math.round(minMm)} мм … ${max}`;
  }
  const min = `${(minMm / MM_PER_INCH).toLocaleString(numLocale(), { maximumFractionDigits: 1 })} in`;
  const max = `${(maxMm / 304.8).toLocaleString(numLocale(), { maximumFractionDigits: 0 })} ft`;
  return `${min} … ${max}`;
};

export const parseNum = (raw: string, signed = false): number | null => {
  const cleaned = raw
    .replace(/\s/g, '')
    .replace(/\u2212/g, '-')
    .replace(',', '.')
    .replace(signed ? /[^\d.-]/g : /[^\d.]/g, '');
  if (!cleaned || cleaned === '.' || cleaned === '-') return null;
  const v = Number.parseFloat(cleaned);
  if (!Number.isFinite(v)) return null;
  return v;
};

/** Parses a typed length in display units and returns internal millimetres. */
export const parseLen = (raw: string, signed = false): number | null => {
  const v = parseNum(raw, signed);
  if (v === null) return null;
  const mm = toMm(v);
  // Metric lengths are entered and kept as whole millimetres.
  return isMetric() ? Math.round(mm) : mm;
};

/** Concrete often ships in 0.1 m³ steps but we keep 0.01 for accuracy. */
export const m3Value = (mm3: number) => mm3 / 1e9;
