import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FIVERR_GIG_URL } from '@/data/links';

interface ContentPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
  related?: { href: string; label: string }[];
}

/**
 * Shared shell for the service and blog pages.
 * Same dark/coral design system as the homepage, no booking modal here:
 * the CTA sends visitors to homepage pricing, where booking lives.
 */
export default function ContentPage({ eyebrow, title, intro, children, related }: ContentPageProps) {
  return (
    <main className="min-h-screen bg-[#04070E] text-slate-100 relative">
      <div className="cyber-grid" aria-hidden="true" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF4229]/10 border border-[#FF4229]/30 text-[#FFA58A] font-mono text-xs mb-5">
          <span>{eyebrow}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-12">{intro}</p>

        <article className="space-y-10 text-sm sm:text-[15px] leading-relaxed text-slate-300">
          {children}
        </article>

        {/* CTA: booking lives on the homepage pricing section */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#192233] via-[#121824] to-[#0E131E] border border-white/15 flex flex-col items-center text-center gap-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Ready to start?
          </h2>
          <p className="text-sm text-slate-300 max-w-md">
            Pick a package, send your video link, and I will set up the campaign. It takes
            about two minutes, no account needed.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href="/#pricing"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF4229] to-[#FF7A50] text-white font-bold text-sm shadow-[0_4px_20px_rgba(255,66,41,0.4)] hover:scale-105 transition-all"
            >
              <span>See Packages</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={FIVERR_GIG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            >
              <span>Also on Fiverr</span>
            </a>
          </div>
        </div>

        {related && related.length > 0 && (
          <nav aria-label="Related pages" className="mt-10">
            <h2 className="text-xs font-mono uppercase text-slate-500 font-bold mb-3 tracking-wider">
              Keep reading
            </h2>
            <ul className="space-y-2">
              {related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#FFA58A] hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="mt-12 pt-8 border-t border-white/10 text-xs font-mono text-slate-500">
          <p>
            Questions? Email{' '}
            <a href="mailto:contact@fardintareque.com" className="text-[#FFA58A] hover:underline">
              contact@fardintareque.com
            </a>
            .
          </p>
          <p className="mt-2">© 2026 Fardin Ad Works. All rights reserved.</p>
        </div>
      </div>
    </main>
  );
}

export function ContentSection({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg sm:text-xl font-bold text-white mb-3">{heading}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
