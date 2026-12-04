import * as React from 'react';
import { profile } from '@/data/portfolio';

export function Education() {
  const { education } = profile;

  return (
    <section
      id="education"
      className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16"
    >
      <div className="space-y-6">
        <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
          Education
        </h2>

        <div className="p-5 sm:p-6 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114]">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                {education.institution}
              </h3>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-0.5">
                {education.degree}
              </p>
            </div>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {education.period}
            </span>
          </div>

          <div className="mt-4 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-2">
            <span>{education.campus}</span>
            <span className="font-mono text-[11px]">{education.standing}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
