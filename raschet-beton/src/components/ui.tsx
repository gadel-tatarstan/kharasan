import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  fmtM2,
  fmtM3,
  fmtMm,
  fmtSize,
  parseLen,
  stepDisplay,
  toDisplayLen,
  toMm,
  unitArea,
  unitLen,
  unitSize,
  unitVolume,
} from '../lib/format';
import { LANGS, setLang, setUnits, t, useSettings, type Lang, type Units } from '../lib/i18n';

/** Renders a message with `**bold**` runs. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : <span key={i}>{part}</span>))}
    </>
  );
}

export function Btn({
  children,
  onClick,
  variant = 'ghost',
  disabled,
  full,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'soft' | 'danger';
  disabled?: boolean;
  full?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`btn btn--${variant}${full ? ' btn--full' : ''}${className ? ` ${className}` : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="segmented" role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          className={`segmented__item${value === o.value ? ' is-on' : ''}`}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function NumberField({
  label,
  value,
  unit,
  onChange,
  min = 10,
  max = 100000,
  step,
  hint,
  signed,
  fieldKey,
}: {
  label: string;
  value: number;
  unit?: string;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
  /** Accepts a minus sign, for values measured from a reference edge. */
  signed?: boolean;
  /** Lets a label on the canvas find and highlight this exact field. */
  fieldKey?: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? fmtMm(value);
  const unitLabel = unit ?? unitLen();
  const stepSize = step ? stepDisplay(step) : 0;

  const commit = (raw: string) => {
    const parsed = parseLen(raw, signed);
    setDraft(null);
    if (parsed === null) return;
    onChange(Math.min(max, Math.max(min, parsed)));
  };

  /** Steps happen in the unit shown on screen, so inch steps stay round. */
  const stepBy = (dir: 1 | -1) => {
    if (!step) return;
    const next = toMm(toDisplayLen(value) + dir * stepSize);
    onChange(Math.min(max, Math.max(min, next)));
  };

  return (
    <div className="field" data-offset-field={fieldKey}>
      <span className="field__label">{label}</span>
      <div className="field__box">
        {step ? (
          <button
            type="button"
            className="stepper"
            aria-label={t('common.less')}
            onClick={() => stepBy(-1)}
          >
            −
          </button>
        ) : null}
        {signed ? (
          <button
            type="button"
            className="stepper"
            aria-label={t('common.changeSign')}
            onClick={() => onChange(-value)}
          >
            ±
          </button>
        ) : null}
        <input
          className="field__input"
          inputMode="decimal"
          enterKeyHint="done"
          value={shown}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={(e) => commit(e.target.value)}
          onKeyDown={(e) => {
            // The "done" key on a numeric Android keyboard may report either a
            // named Enter or keyCode 13; both must fold the keyboard away.
            if (e.key === 'Enter' || e.keyCode === 13) {
              e.preventDefault();
              e.currentTarget.blur();
              // The sheet re-renders right after the value is committed; if the
              // WebView restores focus to the input, blur it again once more.
              window.setTimeout(() => {
                const el = document.activeElement;
                if (el instanceof HTMLElement && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) {
                  el.blur();
                }
              }, 80);
            }
          }}
          onFocus={(e) => e.target.select()}
        />
        <span className="field__unit">{unitLabel}</span>
        {step ? (
          <button
            type="button"
            className="stepper"
            aria-label={t('common.more')}
            onClick={() => stepBy(1)}
          >
            +
          </button>
        ) : null}
      </div>
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  );
}

/**
 * A labelled on/off switch. It is a button rather than a checkbox so the whole
 * row is tappable on a phone and the state reads at a glance.
 */
export function Switch({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`switch${checked ? ' is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="switch__text">
        <span className="switch__label">{label}</span>
        {hint && <span className="switch__hint">{hint}</span>}
      </span>
      <span className="switch__track" aria-hidden>
        <span className="switch__thumb" />
      </span>
    </button>
  );
}

/** Round gear that opens the language/units sheet. */
export function SettingsButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={onClick}
      aria-label={t('common.settings')}
      title={t('common.settings')}
    >
      <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden>
        <path
          d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M19.1 13.4a7.6 7.6 0 0 0 0-2.8l1.7-1.3-1.9-3.3-2.1.8a7.4 7.4 0 0 0-2.4-1.4L14.1 3h-4.2l-.3 2.4a7.4 7.4 0 0 0-2.4 1.4l-2.1-.8-1.9 3.3 1.7 1.3a7.6 7.6 0 0 0 0 2.8l-1.7 1.3 1.9 3.3 2.1-.8a7.4 7.4 0 0 0 2.4 1.4l.3 2.4h4.2l.3-2.4a7.4 7.4 0 0 0 2.4-1.4l2.1.8 1.9-3.3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export function EditorHeader({
  title,
  subtitle,
  onBack,
  onInfo,
  onRename,
  onSettings,
}: {
  title: string;
  subtitle?: string;
  onBack: () => void;
  onInfo: () => void;
  onSettings: () => void;
  /** Tapping the name opens the rename dialog; the pencil is the affordance. */
  onRename?: () => void;
}) {
  const titles = (
    <>
      <span className="ed-head__title">
        {title}
        {onRename && (
          <svg className="ed-head__pencil" viewBox="0 0 24 24" width="12" height="12" aria-hidden>
            <path
              d="m4 20 4.5-1.1 9-9a2.1 2.1 0 0 0-3-3l-9 9zM13.8 6.6l3.6 3.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {subtitle && <span className="ed-head__subtitle">{subtitle}</span>}
    </>
  );
  return (
    <header className="ed-head">
      <button type="button" className="icon-btn" onClick={onBack} aria-label={t('common.back')}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
          <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {onRename ? (
        <button
          type="button"
          className="ed-head__titles ed-head__titles--button"
          onClick={onRename}
          aria-label={t('app.projectLabel')}
        >
          {titles}
        </button>
      ) : (
        <div className="ed-head__titles">{titles}</div>
      )}
      <div className="icon-row">
        <button type="button" className="icon-btn" onClick={onInfo} aria-label={t('common.howItWorks')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 11v5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="12" cy="7.8" r="1.15" fill="currentColor" />
          </svg>
        </button>
        <SettingsButton onClick={onSettings} />
      </div>
    </header>
  );
}

export function VolumeHud({
  volumeMm3,
  areaMm2,
  avgThickness,
  kind,
  ready,
  strips,
  size,
  toothVolumeMm3,
}: {
  volumeMm3: number;
  areaMm2: number;
  avgThickness: number;
  kind: 'slab' | 'strip';
  ready: boolean;
  strips?: { center: number; outer: number; inner: number };
  size?: { w: number; h: number } | null;
  /** Part of the volume contributed by the apron tooth, mm³. */
  toothVolumeMm3?: number;
}) {
  const [pulse, setPulse] = useState(0);
  const prev = useRef(volumeMm3);
  useEffect(() => {
    if (Math.abs(prev.current - volumeMm3) > 0.5) {
      prev.current = volumeMm3;
      setPulse((p) => p + 1);
    }
  }, [volumeMm3]);

  if (!ready) {
    return (
      <div className="hud hud--idle">
        <div className="hud__label">{t('hud.volume')}</div>
        <div className="hud__empty">{t('hud.enterLen')}</div>
      </div>
    );
  }

  return (
    <div className="hud">
      <div className="hud__main">
        <div className="hud__label">{t('hud.concreteVolume')}</div>
        <div className="hud__value" key={pulse}>
          {fmtM3(volumeMm3)}
          <span className="hud__unit">{unitVolume()}</span>
        </div>
      </div>
      <div className="hud__side">
        {size && (
          <span
            className="scene-size"
            title={t('hud.sizeTitle')}
            aria-label={t('hud.sizeAria', { w: fmtSize(size.w), h: fmtSize(size.h) })}
          >
            {fmtSize(size.w)} × {fmtSize(size.h)} {unitSize()}
          </span>
        )}
        <div className="hud__meta">
          {kind === 'slab' ? (
            <>
              {t('hud.area')} <span className="hud__num">{fmtM2(areaMm2)}</span> {unitArea()} ·{' '}
              {t('hud.avg')} <span className="hud__num">{fmtMm(avgThickness)}</span> {unitLen()}
            </>
          ) : (
            <>
              {t('hud.centerLen')} <span className="hud__num">{fmtMm(strips?.center ?? 0)}</span>{' '}
              {unitLen()}
              {strips && Math.abs(strips.outer - strips.inner) > 1 && (
                <>
                  {' '}
                  · {t('hud.alongSlopes')}{' '}
                  <span className="hud__num">
                    {fmtMm(strips.inner)}…{fmtMm(strips.outer)}
                  </span>
                </>
              )}
              {toothVolumeMm3 !== undefined && toothVolumeMm3 > 0 && (
                <>
                  {' '}
                  · {t('hud.tooth')} <span className="hud__num">{fmtM3(toothVolumeMm3)}</span>{' '}
                  {unitVolume()}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const SheetState = createContext<{ open: boolean; toggle: () => void } | null>(null);

/**
 * The sheet's tab row: the mode tabs plus a round collapse/expand button.
 * Keeping the button on the tabs line saves the height the old wide grip used
 * and leaves the panel edges clean.
 */
export function SheetTabs({ children }: { children: React.ReactNode }) {
  const sheet = useContext(SheetState);
  return (
    <div className="sheet__tabs">
      {children}
      <button
        type="button"
        className="sheet__toggle"
        onClick={() => sheet?.toggle()}
        aria-expanded={sheet?.open ?? true}
        aria-label={sheet?.open ? t('common.collapse') : t('common.expand')}
        title={sheet?.open ? t('common.collapse') : t('common.expand')}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          {sheet?.open ? (
            <path
              d="M6 9.5 12 15l6-5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M6 14.5 12 9l6 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </button>
    </div>
  );
}

/**
 * Collapsible bottom sheet. On a phone it is capped by CSS to roughly a third
 * of the screen and scrolls on its own; the round button on the tab row folds
 * it down to just those tabs so the drawing gets almost the whole viewport.
 */
export function EditorSheet({
  children,
  expandSignal,
}: {
  children: React.ReactNode;
  /** Bump this to unfold the sheet, e.g. when a canvas label is tapped. */
  expandSignal?: number;
}) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    if (expandSignal) setOpen(true);
  }, [expandSignal]);
  return (
    <SheetState.Provider value={{ open, toggle: () => setOpen((v) => !v) }}>
      <div className={`sheet${open ? '' : ' is-collapsed'}`}>{children}</div>
    </SheetState.Provider>
  );
}

/** In-app confirmation, styled like the help sheet instead of a native alert. */
export function ConfirmDialog({
  title,
  text,
  confirmLabel,
  cancelLabel,
  danger,
  onConfirm,
  onCancel,
}: {
  title: string;
  text: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div className="modal modal--confirm" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal__backdrop" onClick={onCancel} />
      <div className="modal__panel confirm">
        <div className="modal__grip" />
        <h2 className="modal__title">{title}</h2>
        <p className="confirm__text">{text}</p>
        <div className="confirm__actions">
          <Btn onClick={onCancel}>{cancelLabel ?? t('common.cancel')}</Btn>
          <Btn variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
            {confirmLabel ?? t('common.confirm')}
          </Btn>
        </div>
      </div>
    </div>
  );
}

/** One-field dialog shared by renaming a calculation and naming a folder. */
export function NameDialog({
  title,
  label,
  initial,
  placeholder,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  label: string;
  initial: string;
  placeholder?: string;
  confirmLabel?: string;
  onConfirm: (value: string) => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState(initial);
  const inputRef = useRef<HTMLInputElement>(null);
  const clean = value.trim();

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    el.select();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  const submit = () => {
    if (clean) onConfirm(clean);
  };

  return (
    <div className="modal modal--confirm" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal__backdrop" onClick={onCancel} />
      <div className="modal__panel confirm">
        <div className="modal__grip" />
        <h2 className="modal__title">{title}</h2>
        <label className="nameform">
          <span className="field__label">{label}</span>
          <input
            ref={inputRef}
            className="modal__input"
            value={value}
            placeholder={placeholder}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.keyCode === 13) {
                e.preventDefault();
                submit();
              }
            }}
          />
        </label>
        <div className="confirm__actions">
          <Btn onClick={onCancel}>{t('common.cancel')}</Btn>
          <Btn variant="primary" onClick={submit} disabled={!clean}>
            {confirmLabel ?? t('common.save')}
          </Btn>
        </div>
      </div>
    </div>
  );
}

/** Language and measurement-system picker. Changes apply immediately. */
export function SettingsSheet({ onClose }: { onClose: () => void }) {
  const { lang, units } = useSettings();
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={t('settings.title')}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel settings">
        <div className="modal__grip" />
        <h2 className="modal__title">{t('settings.title')}</h2>
        <div className="settings__body">
          <div className="settings__group">
            <span className="settings__label">{t('settings.language')}</span>
            <Segmented<Lang>
              value={lang}
              onChange={setLang}
              options={LANGS.map((l) => ({ value: l.value, label: l.label }))}
            />
          </div>
          <div className="settings__group">
            <span className="settings__label">{t('settings.units')}</span>
            <Segmented<Units>
              value={units}
              onChange={setUnits}
              options={[
                { value: 'metric', label: t('settings.metric') },
                { value: 'imperial', label: t('settings.imperial') },
              ]}
            />
          </div>
          <p className="settings__hint">{t('settings.hint')}</p>
        </div>
        <Btn variant="primary" full onClick={onClose}>
          {t('common.done')}
        </Btn>
      </div>
    </div>
  );
}

export function Toast({ text, onDone }: { text: string; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // Alerts stay until dismissed: a cross closes them, and a press anywhere
  // outside does the same without stealing the press from the screen below.
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const el = ref.current;
      if (el && e.target instanceof Node && el.contains(e.target)) return;
      onDone();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [onDone]);

  return (
    <div className="toast" role="alert" ref={ref}>
      <span className="toast__icon">!</span>
      <span className="toast__text">{text}</span>
      <button type="button" className="toast__close" aria-label={t('common.closeMessage')} onClick={onDone}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
          <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
