import * as React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import { secondaryProjects } from '@/data/portfolio';
import { Reveal } from './Reveal';

export function AdditionalProjects() {
  return (
    <section
      id="more-projects"
      className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
            Additional Projects
          </h2>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500">
            Experiments &amp; Coursework
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {secondaryProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05} className="h-full">
            <article
              className="h-full flex flex-col justify-between p-5 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors gap-4"
            >
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400">
                    {project.status}
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {project.name}
                  </h3>
                </div>

                {project.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded border border-zinc-200/80 dark:border-zinc-800 bg-zinc-950">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 280px"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <p className="text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.summary}
                </p>

                <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {project.implementationNotes}
                </p>

                {project.technicalDetails && project.technicalDetails.length > 0 && (
                  <ul className="space-y-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 list-disc list-outside pl-4 marker:text-zinc-400 dark:marker:text-zinc-600">
                    {project.technicalDetails.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70 flex items-center gap-4 text-xs font-mono">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors underline-offset-4 hover:underline"
                  >
                    <Github className="w-3 h-3" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors underline-offset-4 hover:underline"
                    >
                      <span>Demo</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
