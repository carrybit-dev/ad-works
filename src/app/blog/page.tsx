import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Short, honest guides for YouTube creators: how Google Ads promotion actually works, and how to pick which video to promote.',
  alternates: {
    canonical: 'https://www.fardintareque.com/blog',
  },
};

const posts = [
  {
    href: '/blog/how-google-ads-youtube-promotion-works',
    title: 'How Google Ads YouTube Promotion Actually Works',
    date: 'December 6, 2026',
    summary:
      'What happens when you promote a video with Google Ads, what in-feed discovery ads are, and what the promotion can and cannot do for your channel.',
  },
  {
    href: '/blog/how-to-pick-which-video-to-promote',
    title: 'How to Pick Which Video to Promote',
    date: 'December 6, 2026',
    summary:
      'Not every video is worth promoting. Here is how to choose the one video that gives you the best return, and which videos to leave alone.',
  },
];

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-[#04070E] text-slate-100 relative">
      <div className="cyber-grid" aria-hidden="true" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors mb-10"
        >
          <span>← Back to home</span>
        </Link>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF4229]/10 border border-[#FF4229]/30 text-[#FFA58A] font-mono text-xs mb-5">
          <span>BLOG</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Blog
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-12">
          Short, honest guides for creators. No hype, no tricks, just how this stuff actually
          works.
        </p>

        <ul className="space-y-6">
          {posts.map((post) => (
            <li key={post.href}>
              <Link
                href={post.href}
                className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#FF4229]/40 transition-colors"
              >
                <p className="text-xs font-mono text-slate-500 mb-2">{post.date}</p>
                <h2 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#FFA58A] transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed mb-3">{post.summary}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFA58A]">
                  Read more
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 pt-8 border-t border-white/10 text-xs font-mono text-slate-500">
          <p>© 2026 Fardin Ad Works. All rights reserved.</p>
        </div>
      </div>
    </main>
  );
}
