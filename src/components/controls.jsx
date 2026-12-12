// Form controls and disclosure patterns: all keyboard and screen-reader friendly.
import { useId, useState, useRef, useEffect } from 'react';
import { cx, Icon } from './ui';

/* ---------- SegmentedControl ----------
 * Radio-group semantics. Arrow keys move selection.
 * size: sm | md ; tone: light | dark
 */
export function SegmentedControl({ label, options, value, onChange, size = 'md', tone = 'light', className }) {
  const name = useId();
  return (
    <fieldset className={cx('inline-flex', className)}>
      <legend className="sr-only">{label}</legend>
      <div className={cx('inline-flex rounded-full border-2 p-1', tone === 'dark' ? 'border-cream/30 bg-maroon-800' : 'border-ink bg-white')}>
        {options.map((o) => {
          const active = o.value === value;
          return (
            <label key={o.value}
              className={cx(
                'relative cursor-pointer rounded-full font-semibold transition-colors duration-150',
                size === 'sm' ? 'px-3 py-1.5 text-[13px]' : 'px-4 py-2 text-[14px]',
                active
                  ? tone === 'dark' ? 'bg-cream text-maroon-700' : 'bg-ink text-cream'
                  : tone === 'dark' ? 'text-cream/80 hover:text-cream' : 'text-ink-2 hover:bg-pink-100',
                'has-[:focus-visible]:shadow-focus',
              )}>
              <input type="radio" name={name} value={o.value} checked={active} onChange={() => onChange(o.value)} className="sr-only" />
              {o.label}
              {o.hint && <span className={cx('ml-1.5 text-[11px] font-medium', active ? 'opacity-80' : 'opacity-60')}>{o.hint}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/* ---------- Switch ----------
 * role="switch", visible label + optional description.
 */
export function Switch({ checked, onChange, label, description, disabled }) {
  const id = useId();
  return (
    <div className={cx('flex items-start justify-between gap-4', disabled && 'opacity-50')}>
      <div>
        <label htmlFor={id} className="text-[14px] font-semibold text-ink">{label}</label>
        {description && <p id={id + 'd'} className="text-[13px] leading-snug text-ink-muted">{description}</p>}
      </div>
      <button id={id} type="button" role="switch" aria-checked={checked} aria-describedby={description ? id + 'd' : undefined}
        disabled={disabled} onClick={() => onChange(!checked)}
        className={cx('relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-ink transition-colors duration-150',
          checked ? 'bg-maroon-600' : 'bg-neutral-200')}>
        <span className={cx('inline-block h-5 w-5 rounded-full border-2 border-ink bg-white transition-transform duration-150 ease-out',
          checked ? 'translate-x-[22px]' : 'translate-x-[2px]')} />
      </button>
    </div>
  );
}

/* ---------- PriceInput ----------
 * Slider + typed input kept in sync. Shows inline helper / warning messages.
 */
export function PriceInput({ value, onChange, min = 0, max = 20000, step = 50, label = 'Your price', messages = [] }) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  const fill = `${(Math.min(value, max) - min) / (max - min) * 100}%`;
  const commit = (v) => {
    const n = Math.max(0, Math.min(500000, Math.round(Number(String(v).replace(/[^\d.]/g, '')) || 0)));
    onChange(n);
  };
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className="text-[14px] font-semibold text-ink">{label}</label>
        <div className="flex items-center rounded-md border-2 border-ink bg-white pl-3 focus-within:shadow-focus">
          <span className="font-display text-xl font-bold text-ink-muted" aria-hidden="true">₹</span>
          <input id={id} inputMode="numeric" value={draft} aria-describedby={messages.length ? id + 'm' : undefined}
            onChange={(e) => setDraft(e.target.value)} onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && commit(e.currentTarget.value)}
            className="num w-[108px] bg-transparent py-1.5 pl-1 pr-3 font-display text-2xl font-extrabold text-ink outline-none" />
        </div>
      </div>
      <input type="range" aria-label={`${label} slider`} min={min} max={max} step={step} value={Math.min(value, max)}
        onChange={(e) => onChange(Number(e.target.value))} className="mt-5 w-full mt-range" style={{ '--fill': fill }} />
      <div className="num mt-2 flex justify-between text-[12px] text-ink-muted" aria-hidden="true">
        <span>₹{min.toLocaleString('en-IN')}</span><span>₹{max.toLocaleString('en-IN')}</span>
      </div>
      <div id={id + 'm'} aria-live="polite" className="mt-3 space-y-2 empty:hidden">
        {messages.map((m) => (
          <p key={m.text} className={cx('flex items-start gap-2 rounded-sm px-3 py-2 text-[13px] leading-snug',
            m.tone === 'warning' ? 'bg-warning-bg text-warning-fg' : 'bg-info-bg text-info-fg')}>
            <Icon name={m.tone === 'warning' ? 'alert' : 'info'} className="mt-px h-4 w-4 shrink-0" />{m.text}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ---------- Accordion ----------
 * Button + region pattern with aria-expanded. Supports numbering and single/multi open.
 */
export function Accordion({ items, numbered = true, defaultOpen = -1, className }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx('divide-y-2 divide-ink/10 rounded-xl border-2 border-ink bg-white', className)}>
      {items.map((it, i) => (
        <AccordionItem key={it.q} index={i} numbered={numbered} q={it.q} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)}>
          {it.a}
        </AccordionItem>
      ))}
    </div>
  );
}

export function AccordionItem({ q, children, open, onToggle, index, numbered }) {
  const id = useId();
  return (
    <div>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}
          className="group flex w-full items-start gap-4 px-5 py-5 text-left sm:px-6">
          {numbered && <span className="num mt-0.5 font-display text-[15px] font-bold text-maroon-400">{String(index + 1).padStart(2, '0')}</span>}
          <span className="flex-1 text-[16px] font-semibold leading-snug text-ink group-hover:text-maroon-700">{q}</span>
          <span className={cx('grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink transition-all duration-200',
            open ? 'rotate-45 bg-maroon-600 text-cream' : 'bg-white text-ink')}>
            <Icon name="plus" className="h-4 w-4" strokeWidth={2.5} />
          </span>
        </button>
      </h3>
      <div id={id} role="region" hidden={!open}
        className={cx('px-5 pb-6 text-[15px] leading-relaxed text-ink-muted sm:px-6', numbered && 'sm:pl-[60px] pl-[52px]')}>
        {children}
      </div>
    </div>
  );
}

/* ---------- Term ----------
 * Inline glossary term with an accessible popover (click/tap or focus, Esc closes).
 */
export function Term({ children, def }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current?.contains(e.target))) setOpen(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', close); };
  }, [open]);
  return (
    <span ref={ref} className="relative inline-block">
      <button type="button" aria-expanded={open} aria-describedby={open ? id : undefined} onClick={() => setOpen(!open)}
        className="font-semibold text-ink underline decoration-maroon-300 decoration-dotted decoration-2 underline-offset-4 hover:decoration-maroon-600">
        {children}
      </button>
      {open && (
        <span id={id} role="tooltip"
          className="absolute left-1/2 top-full z-30 mt-2 w-[min(260px,75vw)] -translate-x-1/2 rounded-md border-2 border-ink bg-ink p-3 text-left text-[13px] font-normal leading-snug text-cream shadow-hard-sm">
          <span className="block font-semibold text-pink-300">{children}</span>
          {def}
        </span>
      )}
    </span>
  );
}
