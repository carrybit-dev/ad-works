import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage, { ContentSection } from '@/components/ContentPage';
import { caseStudies } from '@/data/caseStudies';

export const metadata: Metadata = {
  title: 'Promote Your YouTube Video with Real Google Ads',
  description:
    'Promote your YouTube video with real Google Ads in-feed discovery campaigns. Real viewers, no bots. Google Ads policy-compliant. Packages from $20.',
  alternates: {
    canonical: 'https://www.fardintareque.com/promote-youtube-video',
  },
};

const featured = caseStudies.slice(0, 3);

export default function PromoteYouTubeVideoPage() {
  return (
    <ContentPage
      eyebrow="PROMOTE YOUR VIDEO"
      title="Promote Your YouTube Video with Real Google Ads"
      intro="You made a good video. Almost nobody saw it. I run Google Ads that put your video in front of people who already watch your kind of content, so the views are real and the watch time holds up."
      related={[
        { href: '/youtube-promotion-service', label: 'YouTube Promotion Service for Creators' },
        { href: '/blog/how-google-ads-youtube-promotion-works', label: 'How Google Ads YouTube Promotion Actually Works' },
        { href: '/blog/how-to-pick-which-video-to-promote', label: 'How to Pick Which Video to Promote' },
        { href: '/#proofs', label: 'See all 15 verified case studies' },
      ]}
    >
      <ContentSection heading="How it works">
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong className="text-white">Pick a package.</strong> Choose Starter, Growth, or
            Advanced and send your video link. It takes about two minutes, no account needed.
          </li>
          <li>
            <strong className="text-white">I launch your campaign.</strong> I set up a targeted
            Google Ads campaign for your video by hand. Real viewers, no bots, Google Ads
            policy-compliant.
          </li>
          <li>
            <strong className="text-white">Watch it grow.</strong> Follow live progress in your
            order tracker as real views and watch time come in, then keep the organic lift that
            follows.
          </li>
        </ol>
      </ContentSection>

      <ContentSection heading="Packages">
        <ul className="space-y-3">
          <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <strong className="text-white">Starter Promotion, $20.</strong> About 1,000 real
            Google Ads views over 3 days. Best for testing a video&apos;s audience pull before
            scaling up.
          </li>
          <li className="rounded-2xl border border-[#FF4229]/40 bg-[#FF4229]/[0.06] p-5">
            <strong className="text-white">Growth Promotion, $45.</strong> About 2,500 targeted
            views over 7 days. The core package behind most of the verified case studies below.
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <strong className="text-white">Advanced Promotion, $105.</strong> About 8,000
            targeted views over 30 days, plus video growth hacking. Built for flagship releases
            and milestone videos.
          </li>
        </ul>
        <p>
          Full refund if you cancel before launch. If delivery falls below 80 percent of the
          views, you get a free extension or credit. See the{' '}
          <Link href="/refund" className="text-[#FFA58A] hover:underline">
            refund policy
          </Link>{' '}
          for the full terms.
        </p>
      </ContentSection>

      <ContentSection heading="Real results from real campaigns">
        <p>
          I have promoted 300+ videos since 2022. Here are three recent runs, with the before
          and after views pulled from YouTube Studio.
        </p>
        <ul className="space-y-3">
          {featured.map((c) => (
            <li key={c.t} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <strong className="text-white">{c.t}.</strong> {c.bv} views to {c.av} views in{' '}
              {c.d.toLowerCase().replace('-day', ' days')} ({c.g}).
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection heading="What I need from you">
        <p>
          Just the public URL of the YouTube video you want to promote. I never need login
          access or any permissions on your channel. All targeting is set up externally inside
          Google Ads.
        </p>
      </ContentSection>

      <ContentSection heading="Is it safe for my channel?">
        <p>
          Yes. The views come from official in-feed Google Video Discovery ads, run through a
          Google Ads MCC account. Because Alphabet owns both YouTube and Google Ads, this is
          the same promotional mechanism major studios, record labels, and verified brands use.
          It is delivered through Google&apos;s official ad network, the same method brands and
          labels use. No fake traffic, no bots, and every view is a real person who
          chose to click your thumbnail.
        </p>
        <p>
          What I do not do: bot views, click farms, or anything that fakes engagement. Those
          bounce within seconds and hurt your channel. Real viewers watch because they are
          interested, and that is why the growth holds up after the campaign ends.
        </p>
      </ContentSection>
    </ContentPage>
  );
}
