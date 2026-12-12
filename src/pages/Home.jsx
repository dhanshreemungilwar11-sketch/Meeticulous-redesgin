import { Link } from 'react-router-dom';
import { Badge, Icon } from '../components/ui';
import { CANDIDATE, REPO_URL } from '../config';

const ITEMS = [
  ['/features/payments', 'Category 1', 'Feature: Payments', 'Component-driven redesign: honest timing, receipts that add up, a plan-recommending calculator.'],
  ['/host-fees', 'Category 2', 'Host Fee Schedule', 'Designed from scratch: plain-language fees, live payout calculator, tax and cancellations made clear.'],
  ['/components', 'Deliverable', 'Component breakdown', 'Every reusable component with its variants and states.'],
  ['/before-after', 'Thinking', 'Before → after', 'The live pages next to the redesign, with every change numbered and explained.'],
  ['/rationale', 'Deliverable', 'Design rationale', 'Five lines per page, plus the full audit of the live pages.'],
];

export default function Home() {
  return (
    <div className="container-page py-14 sm:py-20">
      <Badge tone="maroon">Full Stack Engineer Internship · Design assignment</Badge>
      <h1 className="mt-5 max-w-3xl font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[64px]">
        Making Meeticulous’ money pages <span className="font-serif font-normal italic tracking-normal text-maroon-600">add up.</span>
      </h1>
      <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-2">
        Two pages, one problem: hosts can’t predict what they’ll take home. I redesigned the Payments feature page and rebuilt the Host Fee Schedule around a single, shared fee engine. By {CANDIDATE}.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {ITEMS.map(([to, tag, t, d]) => (
          <Link key={to} to={to} className="group rounded-xl border-2 border-ink bg-white p-6 shadow-hard-sm transition-transform hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-hard">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-maroon-600">{tag}</p>
            <p className="mt-2 flex items-center justify-between font-display text-[24px] font-extrabold text-ink">{t}<Icon name="arrow" className="h-5 w-5 text-maroon-600 transition-transform group-hover:translate-x-1" /></p>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{d}</p>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-[14px] text-ink-muted">
        Built with React, Vite and Tailwind · Check at 375px and 1280px · <a href={REPO_URL} className="font-semibold text-maroon-700 underline">Source on GitHub</a>
      </p>
    </div>
  );
}
