// Primitive, reusable building blocks. Every page is assembled from these.
import { Link } from 'react-router-dom';

const cx = (...c) => c.filter(Boolean).join(' ');
export { cx };

/* ---------- Button ----------
 * variant: primary | secondary | dark | ghost | light
 * size: sm | md | lg
 * states: hover (lift), active (press), focus-visible (rose ring), disabled, loading
 */
const BTN_BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none ' +
  'transition-[transform,box-shadow,background-color,color] duration-150 ease-out ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0';
const BTN_VARIANT = {
  primary:
    'bg-maroon-600 text-cream border-2 border-ink shadow-hard-sm hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-hard active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  secondary:
    'bg-white text-ink border-2 border-ink hover:bg-pink-100 active:translate-y-[1px]',
  dark: 'bg-ink text-cream border-2 border-ink hover:bg-maroon-900',
  light: 'bg-cream text-maroon-700 border-2 border-cream hover:bg-white shadow-[4px_4px_0_#3D0516] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]',
  ghost: 'text-maroon-700 underline decoration-2 underline-offset-4 decoration-maroon-200 hover:decoration-maroon-600 px-0',
};
const BTN_SIZE = { sm: 'h-9 px-4 text-[13px]', md: 'h-11 px-5 text-[15px]', lg: 'h-[52px] px-7 text-base' };

export function Button({ as, to, href, variant = 'primary', size = 'md', loading, icon, iconRight, className, children, ...rest }) {
  const classes = cx(BTN_BASE, BTN_VARIANT[variant], variant !== 'ghost' && BTN_SIZE[size], className);
  const content = (
    <>
      {loading ? <Spinner /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  );
  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={classes} {...rest}>{content}</a>;
  const Tag = as || 'button';
  return (
    <Tag className={classes} disabled={loading || rest.disabled} aria-busy={loading || undefined} {...rest}>
      {content}
    </Tag>
  );
}

export const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" fill="none" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

/* ---------- Badge ----------
 * tone: maroon | neutral | success | warning | info | outline | dark
 */
const BADGE_TONE = {
  maroon: 'bg-maroon-100 text-maroon-700',
  neutral: 'bg-neutral-100 text-ink-2',
  success: 'bg-success-bg text-success-fg',
  warning: 'bg-warning-bg text-warning-fg',
  info: 'bg-info-bg text-info-fg',
  danger: 'bg-danger-bg text-danger-fg',
  outline: 'border-2 border-ink text-ink bg-white',
  dark: 'bg-ink text-cream',
};
export function Badge({ tone = 'maroon', icon, className, children }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold leading-none', BADGE_TONE[tone], className)}>
      {icon}
      {children}
    </span>
  );
}

/* ---------- Eyebrow + SectionHeading ---------- */
export function Eyebrow({ className, children, tone = 'maroon' }) {
  return (
    <p className={cx('text-xs font-bold uppercase tracking-[0.14em]', tone === 'light' ? 'text-pink-300' : 'text-maroon-600', className)}>
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, lead, align = 'left', tone = 'default', id, className }) {
  const light = tone === 'light';
  return (
    <div className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow tone={light ? 'light' : 'maroon'} className="mb-3">{eyebrow}</Eyebrow>}
      <h2 id={id} className={cx('font-display text-[30px] font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-[40px]', light ? 'text-cream' : 'text-ink')}>
        {title}
      </h2>
      {lead && <p className={cx('mt-4 text-[16px] leading-relaxed sm:text-[17px]', light ? 'text-cream/80' : 'text-ink-muted')}>{lead}</p>}
    </div>
  );
}

/* ---------- Section ----------
 * tone: cream | white | maroon | blush
 */
const SECTION_TONE = { cream: 'bg-cream', white: 'bg-white', maroon: 'bg-maroon-600 text-cream', blush: 'bg-pink-200', ink: 'bg-ink text-cream' };
export function Section({ tone = 'cream', className, children, ...rest }) {
  return (
    <section className={cx(SECTION_TONE[tone], 'py-16 sm:py-24', className)} {...rest}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/* ---------- Card ----------
 * variant: default (border) | hard (ink border + hard shadow) | tinted | ghost | interactive
 */
const CARD_VARIANT = {
  default: 'bg-white border border-line shadow-sm',
  hard: 'bg-white border-2 border-ink shadow-hard',
  tinted: 'bg-pink-100 border border-maroon-100',
  ghost: 'bg-transparent border border-dashed border-neutral-300',
  interactive:
    'bg-white border-2 border-ink shadow-hard-sm transition-transform duration-150 ease-out hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-hard',
};
export function Card({ variant = 'default', as: Tag = 'div', className, children, ...rest }) {
  return <Tag className={cx('rounded-xl', CARD_VARIANT[variant], className)} {...rest}>{children}</Tag>;
}

/* ---------- FeatureCard ---------- */
export function FeatureCard({ icon, title, children, tag }) {
  return (
    <Card className="flex h-full flex-col p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-md bg-maroon-100 text-maroon-600" aria-hidden="true">{icon}</span>
        {tag && <Badge tone="neutral">{tag}</Badge>}
      </div>
      <h3 className="text-[17px] font-bold leading-snug text-ink">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{children}</p>
    </Card>
  );
}

/* ---------- Callout ----------
 * tone: info | warning | success | danger | brand
 */
const CALLOUT_TONE = {
  info: 'bg-info-bg text-info-fg border-info-fg/20',
  warning: 'bg-warning-bg text-warning-fg border-marigold-400',
  success: 'bg-success-bg text-success-fg border-success-fg/20',
  danger: 'bg-danger-bg text-danger-fg border-danger-fg/20',
  brand: 'bg-maroon-50 text-maroon-800 border-maroon-200',
};
const CALLOUT_ICON = {
  info: 'M12 8h.01M11 12h1v4h1',
  warning: 'M12 9v4m0 4h.01',
  success: 'M8 12l3 3 5-6',
  danger: 'M9 9l6 6m0-6l-6 6',
  brand: 'M12 8h.01M11 12h1v4h1',
};
export function Callout({ tone = 'info', title, children, className, role }) {
  return (
    <div role={role} className={cx('flex gap-3 rounded-md border p-4 text-[14px] leading-relaxed', CALLOUT_TONE[tone], className)}>
      <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d={CALLOUT_ICON[tone]} />
      </svg>
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div className={cx(title && 'mt-0.5', 'opacity-95')}>{children}</div>
      </div>
    </div>
  );
}

/* ---------- Icons (inline, 24px stroke) ---------- */
const P = {
  upi: 'M4 7h16v10H4zM4 11h16M8 15h3',
  shield: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',
  percent: 'M19 5L5 19M7 7h.01M17 17h.01',
  clock: 'M12 7v5l3 2 M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  bank: 'M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18',
  file: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  gift: 'M4 11h16v10H4zM2 7h20v4H2zM12 7v14M12 7S10 3 7.5 3 5 6 7 7M12 7s2-4 4.5-4S19 6 17 7',
  check: 'M5 12l5 5L20 7',
  x: 'M6 6l12 12M18 6L6 18',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  info: 'M12 8h.01M11 12h1v4h1 M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  whatsapp: 'M4 20l1.3-4A8 8 0 1 1 8 18.7z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1 0-2-1-2-2l1-1-1-2z',
  calendar: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',
  wallet: 'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H3zM3 7l12-3v3M16 13h2',
  doc: 'M7 3h10v18H7zM10 8h4M10 12h4M10 16h2',
  menu: 'M4 7h16M4 12h16M4 17h16',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  chevron: 'M6 9l6 6 6-6',
  alert: 'M12 9v4m0 4h.01M10.3 3.9L2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  pin: 'M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
};
export function Icon({ name, className = 'h-5 w-5', strokeWidth = 2, label }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path d={P[name]} />
    </svg>
  );
}
