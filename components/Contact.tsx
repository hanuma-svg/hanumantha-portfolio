'use client';

import * as React from 'react';
import { Mail, Github, Linkedin, ArrowUpRight, Copy, Check } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const contactItems = [
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/hanuma-svg',
      href: profile.links.github,
      icon: Github,
      isExternal: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/hanumantha-l-2ba762333',
      href: profile.links.linkedin,
      icon: Linkedin,
      isExternal: true,
    },
    {
      id: 'email',
      label: 'Email',
      value: profile.links.email,
      href: `mailto:${profile.links.email}`,
      icon: Mail,
      isCopyable: true,
      copied: copiedEmail,
    },
  ];

  return (
    <section
      id="contact"
      className="py-14 sm:py-16 border-b border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-medium">
            Contact
          </h2>
          <p className="mt-3 text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Open to internship opportunities.
          </p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
            Looking for Full-Stack Developer, Backend Engineering, or AI Engineering internships. Feel free to explore my code on GitHub or get in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {contactItems.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 shrink-0">
                  <item.icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                    {item.label}
                  </p>
                  <a
                    href={item.href}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    className="text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:underline truncate block"
                  >
                    {item.value}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {item.isCopyable && (
                  <button
                    type="button"
                    onClick={() => copyToClipboard(item.value)}
                    aria-label={item.copied ? 'Email copied' : `Copy ${item.label}`}
                    title={item.copied ? 'Copied' : `Copy ${item.label}`}
                    className="p-1.5 rounded text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    {item.copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
                <a
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={`Open ${item.label}`}
                  className="p-1.5 rounded text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <span className="sr-only" aria-live="polite">
          {copiedEmail ? 'Email address copied to clipboard.' : ''}
        </span>
      </div>
    </section>
  );
}
