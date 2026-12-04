import * as React from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Hero() {
  return (
    <section
      id="top"
      className="pt-16 pb-14 sm:pt-24 sm:pb-20 border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="flex flex-col gap-7">
        {/* Availability Indicator */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 text-xs font-mono text-zinc-700 dark:text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
            {profile.availability}
          </span>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            {profile.location}
          </span>
        </div>

        {/* Name & Headline */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            {profile.name}
          </h1>
          <p className="text-base sm:text-lg font-mono text-zinc-600 dark:text-zinc-400">
            {profile.headline}
          </p>
        </div>

        {/* Introduction */}
        <p className="max-w-2xl text-base sm:text-[17px] leading-relaxed text-zinc-700 dark:text-zinc-300">
          {profile.intro}
        </p>

        {/* Action Buttons */}
        <div className="pt-1 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 text-xs font-mono font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            <span>View Projects</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-zinc-800 dark:text-zinc-200 text-xs font-mono hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
          </a>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-zinc-800 dark:text-zinc-200 text-xs font-mono hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
