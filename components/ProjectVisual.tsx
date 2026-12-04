import * as React from 'react';
import Image from 'next/image';
import { ProjectVisualKind } from '@/data/portfolio';

interface ProjectVisualProps {
  visual: ProjectVisualKind;
  title: string;
}

export function ProjectVisual({ visual, title }: ProjectVisualProps) {
  if (visual.type === 'image') {
    return (
      <div className="overflow-hidden rounded-md border border-zinc-200/90 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80">
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
          <span className="ml-2 text-[10px] font-mono text-zinc-500 dark:text-zinc-500 truncate">
            {title}
          </span>
        </div>
        <div className="relative aspect-[16/10] w-full bg-zinc-950">
          <Image
            src={visual.src}
            alt={visual.alt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0c0c0f]">
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-200/80 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70">
        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Architecture Overview
        </span>
        <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-500">
          SQLGlot AST Pipeline
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <MiniNl2SqlPreview />
      </div>
    </div>
  );
}

function MiniNl2SqlPreview() {
  const steps = [
    { step: '01 parse()', detail: 'Rule match -> metric, orders, customer_id' },
    { step: '02 build()', detail: 'Whitelist check + SQLGlot AST -> SQLite' },
    { step: '03 execute()', detail: 'Run query + return structured audit trail' },
  ];

  return (
    <div className="space-y-3 text-xs font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {steps.map((s) => (
          <div
            key={s.step}
            className="p-2.5 rounded border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 space-y-1"
          >
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {s.step}
            </p>
            <p className="text-[11px] leading-snug text-zinc-800 dark:text-zinc-200">
              {s.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="px-3 py-2 rounded border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-[11px] text-zinc-700 dark:text-zinc-300 overflow-x-auto">
        <span className="text-zinc-400 dark:text-zinc-500">SQL: </span>
        SELECT COUNT(*) FROM orders WHERE customer_id = 5
      </div>
    </div>
  );
}
