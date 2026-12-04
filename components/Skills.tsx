import * as React from 'react';
import { skillCategories } from '@/data/portfolio';

export function Skills() {
  return (
    <section
      id="skills"
      className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
            Technical Skills
          </h2>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500">
            Verified across repositories
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillCategories.map((group, idx) => (
            <div
              key={group.category}
              className={`p-5 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] space-y-3 ${
                idx === skillCategories.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-medium">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
