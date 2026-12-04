import * as React from 'react';
import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="py-10 text-xs text-zinc-500 dark:text-zinc-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-zinc-700 dark:text-zinc-400">
            &copy; 2026 {profile.name}
          </p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-500">
            Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors underline-offset-4 hover:underline"
          >
            GitHub
          </a>
          <span className="text-zinc-300 dark:text-zinc-800" aria-hidden="true">&bull;</span>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors underline-offset-4 hover:underline"
          >
            LinkedIn
          </a>
          <span className="text-zinc-300 dark:text-zinc-800" aria-hidden="true">&bull;</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
