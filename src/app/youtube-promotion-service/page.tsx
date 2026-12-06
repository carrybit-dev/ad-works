import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage, { ContentSection } from '@/components/ContentPage';

export const metadata: Metadata = {
  title: 'YouTube Promotion Service for Creators',
  description:
    'A YouTube promotion service that runs real Google Ads for creators. Targeted in-feed discovery campaigns, 100 percent monetization safe, no channel access needed. Packages from $20.',
  alternates: {
    canonical: 'https://www.fardintareque.com/youtube-promotion-service',
  },
};

export default function YouTubePromotionServicePage() {
  return (
    <ContentPage
      eyebrow="YOUTUBE PROMOTION SERVICE"
      title="YouTube Promotion Service for Creators"
      intro="Most creators do not have a content problem. They have a discovery problem. This service puts your videos in front of the right viewers with real Google Ads, so good work stops sitting at 50 views."
      related={[
        { href: '/promote-youtube-video', label: 'Promote Your YouTube Video with Real Google Ads' },
        { href: '/blog/how-google-ads-youtube-promotion-works', label: 'How Google Ads YouTube Promotion Actually Works' },
        { href: '/blog/how-to-pick-which-video-to-promote', label: 'How to Pick Which Video to Promote' },
        { href: '/#pricing', label: 'See packages and pricing' },
      ]}
    >
      <ContentSection heading="What the service is">
        <p>
          I run short, laser-focused Google Ads discovery campaigns for one YouTube video at a
          time. Your video shows up as an in-feed ad next to videos people already watch in
          your niche. They click because the topic interests them, and they watch because the
          video is good. That is the whole service: real viewers, matched to your content.
        </p>
        <p>
          I have been running YouTube ad campaigns since 2022 and have promoted 300+ videos
          for creators around the world, across gaming, music, travel, and entertainment.
        </p>
      </ContentSection>

      <ContentSection heading="How this is different from buying views">
        <p>
          Cheap view sellers use bots and click farms. Those views bounce within seconds, add
          no watch time, and can get your video flagged. Google Ads works the other way: your
          thumbnail is shown to real people, and only the ones who are interested click. They
          watch for minutes, leave real likes, and sometimes subscribe. That is why the growth
          holds up after the campaign ends instead of disappearing the next day.
        </p>
      </ContentSection>

      <ContentSection heading="Who I target">
        <p>
          Every campaign is targeted by hand to your video. I match the audience to your
          niche, language, and the channels your viewers already watch. You can pick target
          countries, including the US, UK, Canada, Australia, or worldwide, and name
          competitor channels whose audiences should see your video.
        </p>
        <p>
          Targeting the highest AdSense RPM countries also helps your channel later, because
          the viewers who find you through the campaign are the kind of audience advertisers
          pay more to reach.
        </p>
      </ContentSection>

      <ContentSection heading="What happens after you book">
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            You send your video link and pick a package. Booking takes about two minutes.
          </li>
          <li>
            I set up the campaign and submit it for Google review within 12 to 24 hours.
            Google usually approves within 4 to 12 hours.
          </li>
          <li>
            Real niche-matched viewers start watching. You track everything live in your own
            YouTube Studio and in the order tracker on this site.
          </li>
        </ol>
        <p>
          I never need login access to your channel. The only thing I need is the public URL
          of the video.
        </p>
      </ContentSection>

      <ContentSection heading="Packages">
        <ul className="space-y-3">
          <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <strong className="text-white">Starter Promotion, $20.</strong> About 1,000 real
            views over 3 days. A low-risk way to test a video.
          </li>
          <li className="rounded-2xl border border-[#FF4229]/40 bg-[#FF4229]/[0.06] p-5">
            <strong className="text-white">Growth Promotion, $45.</strong> About 2,500 targeted
            views over 7 days. The most booked package.
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <strong className="text-white">Advanced Promotion, $105.</strong> About 8,000
            targeted views over 30 days, plus video growth hacking.
          </li>
        </ul>
        <p>
          Full refund if you cancel before launch, and a free extension or credit if delivery
          falls below 80 percent of the views. Full terms are in the{' '}
          <Link href="/refund" className="text-[#FFA58A] hover:underline">
            refund policy
          </Link>
          .
        </p>
      </ContentSection>

      <ContentSection heading="What I will not promise">
        <p>
          I do not promise a fixed number of views or subscribers. Every channel is different,
          and the final result depends on the video itself. What I can promise is honest
          targeting, real viewers from Google Ads, and full transparency: you watch the
          numbers move in your own YouTube Studio, and you can see the before and after on
          every campaign.
        </p>
      </ContentSection>
    </ContentPage>
  );
}
