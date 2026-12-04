import * as React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { featuredProjects } from '@/data/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './Reveal';

export function Projects() {
  return (
    <section
      id="projects"
      className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16"
    >
      <div className="space-y-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
            Featured Projects
          </h2>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500">
            0{featuredProjects.length} Selected
          </span>
        </div>

        <div className="space-y-8">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 0.04, 0.16)}>
            <article
              className="p-5 sm:p-7 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div className="space-y-5">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {project.name}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="self-start text-[11px] font-mono px-2.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 shrink-0">
                    {project.status}
                  </span>
                </div>

                {/* Project Visual */}
                <ProjectVisual visual={project.visual} title={project.name} />

                {/* Problem & What Was Built */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm leading-relaxed">
                  <div className="space-y-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Problem
                    </p>
                    <p className="text-zinc-700 dark:text-zinc-300">{project.problem}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      What I Built
                    </p>
                    <p className="text-zinc-700 dark:text-zinc-300">{project.built}</p>
                  </div>
                </div>

                {/* Key Technical Decisions */}
                <div className="space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Key Technical Decisions
                  </p>
                  <ul className="space-y-1.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400 list-disc list-outside pl-4 marker:text-zinc-400 dark:marker:text-zinc-600">
                    {project.decisions.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>

                {project.note && (
                  <p className="text-xs font-mono px-3 py-2 rounded border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400">
                    Note: {project.note}
                  </p>
                )}

                {/* Stack Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="pt-4 flex flex-wrap items-center gap-5 text-xs font-mono border-t border-zinc-200/70 dark:border-zinc-800/70">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors underline-offset-4 hover:underline"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors font-medium underline-offset-4 hover:underline"
                    >
                      <span>Live Demo</span>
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
