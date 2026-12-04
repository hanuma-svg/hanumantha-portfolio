import * as React from 'react';
import { profile } from '@/data/portfolio';

export function About() {
  return (
    <section
      id="about"
      className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
            About
          </h2>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500">
            {profile.education.standing}
          </span>
        </div>

        <div className="space-y-4 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
          {profile.about.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
