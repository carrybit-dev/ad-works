import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage, { ContentSection } from '@/components/ContentPage';

export const metadata: Metadata = {
  title: 'How Google Ads YouTube Promotion Actually Works',
  description:
    'What happens when you promote a YouTube video with Google Ads: in-feed discovery ads, targeting, setup time, and what the promotion can and cannot do.',
  alternates: {
    canonical: 'https://www.fardintareque.com/blog/how-google-ads-youtube-promotion-works',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'How Google Ads YouTube Promotion Actually Works',
  description:
    'What happens when you promote a YouTube video with Google Ads: in-feed discovery ads, targeting, setup time, and what the promotion can and cannot do.',
  datePublished: '2026-12-06',
  author: {
    '@type': 'Person',
    name: 'Fardin Tareque',
    url: 'https://www.fardintareque.com',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Fardin Ad Works',
    url: 'https://www.fardintareque.com',
  },
};

export default function HowGoogleAdsPromotionWorksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContentPage
        eyebrow="BLOG · DECEMBER 6, 2026"
        title="How Google Ads YouTube Promotion Actually Works"
        intro="Most creators have heard that you can promote a video with Google Ads. Few know what actually happens behind the scenes. Here is the plain version, start to finish."
        related={[
          { href: '/blog/how-to-pick-which-video-to-promote', label: 'How to Pick Which Video to Promote' },
          { href: '/promote-youtube-video', label: 'Promote Your YouTube Video with Real Google Ads' },
          { href: '/youtube-promotion-service', label: 'YouTube Promotion Service for Creators' },
        ]}
      >
        <ContentSection heading="The short version">
          <p>
            Your video is shown as an ad inside YouTube, next to videos people already watch.
            Someone sees your thumbnail, decides the topic looks interesting, clicks, and
            watches. Google charges for the click, not for showing the thumbnail. That is the
            whole mechanism. Everything else is targeting and setup.
          </p>
        </ContentSection>

        <ContentSection heading="In-feed discovery ads">
          <p>
            The ad format is called in-feed discovery. Your thumbnail and title appear in the
            YouTube home feed, in search results, and next to related videos. It looks like a
            normal video recommendation, with a small &quot;Ad&quot; label. Nothing is forced:
            nobody watches unless they choose to click.
          </p>
          <p>
            That choice matters. Because viewers click on purpose, they stay longer than bot
            traffic, and the watch time they generate sends a real signal to YouTube&apos;s
            recommendation system. That is why promoted videos often keep growing after the
            campaign ends.
          </p>
        </ContentSection>

        <ContentSection heading="Targeting: who sees your video">
          <p>
            A campaign is only as good as its targeting. Before launch, I set the audience by
            hand: the topics and keywords your video covers, the channels whose viewers would
            like it, the language, and the countries. You can target the US, UK, Canada,
            Australia, or worldwide, and name competitor channels whose audiences should see
            your video.
          </p>
          <p>
            Bad targeting is the most common way people waste money on YouTube ads. Showing a
            gaming longplay to people who watch cooking videos gets clicks from no one, or
            clicks from the wrong people who leave in ten seconds.
          </p>
        </ContentSection>

        <ContentSection heading="What happens after you book">
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              You send the video link and pick a package. That takes about two minutes.
            </li>
            <li>
              I build the campaign and submit it for Google review within 12 to 24 hours.
              Google usually approves within 4 to 12 hours.
            </li>
            <li>
              The ad goes live. Views, watch time, and likes show up in your own YouTube
              Studio, so you can see exactly what is happening.
            </li>
          </ol>
        </ContentSection>

        <ContentSection heading="What it cannot do">
          <p>
            Promotion cannot fix a video nobody wants to watch. If the thumbnail is
            misleading or the first 30 seconds are slow, people click away, and no amount of
            ads will save it. It also cannot promise a fixed number of subscribers. Subscribers
            come when viewers like what they see and want more of it.
          </p>
          <p>
            What it can do is put a good video in front of the right people. If the video
            holds their attention, YouTube notices, and the recommendations start doing the
            rest.
          </p>
        </ContentSection>

        <ContentSection heading="What it costs">
          <p>
            Google Ads is paid advertising, so every view costs money. My packages start at
            $20 for about 1,000 views over 3 days, and go up to $105 for about 8,000 views
            over 30 days. There is no free test, because a free campaign does not exist: the
            money goes to Google for the ad placements. Full pricing is on the{' '}
            <Link href="/#pricing" className="text-[#FFA58A] hover:underline">
              homepage
            </Link>
            .
          </p>
        </ContentSection>
      </ContentPage>
    </>
  );
}
