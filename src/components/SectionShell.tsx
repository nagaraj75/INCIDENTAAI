import type { ReactNode } from 'react';

interface SectionShellProps {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function SectionShell({ id, number, title, subtitle, children }: SectionShellProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-cyan-500/15 pt-12 pb-16"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
            <span>Section {number}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
        <a
          href={`#${id}`}
          className="font-mono text-xs text-slate-500 transition hover:text-cyan-300"
          aria-label={`Jump to ${title}`}
        >
          #{id}
        </a>
      </div>
      {children}
    </section>
  );
}
