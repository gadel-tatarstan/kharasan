import { afterEach, describe, expect, it } from 'vitest';
import { fmtM2, fmtM3, fmtMm, fmtSize, parseLen, toDisplayLen } from './format';
import { setLang, setUnits, t } from './i18n';

afterEach(() => {
  setUnits('metric');
  setLang('ru');
});

describe('measurement units', () => {
  it('shows whole millimetres and parses them back in metric', () => {
    expect(fmtMm(1500)).toBe('1 500');
    expect(parseLen('2 000')).toBe(2000);
    // Fractional millimetres from an imperial entry are never shown or kept.
    expect(fmtMm(304.8)).toBe('305');
    expect(toDisplayLen(304.8)).toBe(305);
    expect(parseLen('304,8')).toBe(305);
  });

  it('converts lengths, areas and volumes to imperial units', () => {
    setUnits('imperial');
    expect(fmtMm(25.4)).toBe('1');
    expect(fmtMm(304.8)).toBe('12');
    expect(fmtSize(3048)).toBe('10');
    expect(fmtM2(92903.04)).toBe('1,00');
    expect(fmtM3(764554857.984)).toBe('1,00');
    expect(parseLen('2')).toBeCloseTo(50.8, 6);
    // Inches keep their fraction: whole inches would be a 25.4 mm step.
    expect(toDisplayLen(304.8)).toBeCloseTo(12, 6);
    expect(parseLen('12,5')).toBeCloseTo(317.5, 6);
  });
});

describe('interface languages', () => {
  it('translates messages and interpolates parameters', () => {
    expect(t('ed.dims')).toBe('Контур');
    setLang('en');
    expect(t('ed.dims')).toBe('Outline');
    expect(t('slab.deleteContour', { n: 2 })).toBe('Delete outline 2');
    setLang('ar');
    expect(t('ed.dims')).toBe('المحيط');
  });
});
