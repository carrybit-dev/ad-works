import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.fardintareque.com'),
  applicationName: 'Fardin Ad Works',
  title: {
    default: 'YouTube Video Promotion via Google Ads | Fardin Ad Works',
    template: '%s | Fardin Ad Works',
  },
  description:
    'Real viewers for your YouTube videos through targeted Google Ads. Plans from $20, 300+ videos promoted, refund policy included.',
  alternates: {
    canonical: 'https://www.fardintareque.com',
  },
  openGraph: {
    title: 'YouTube Video Promotion via Google Ads | Fardin Ad Works',
    description:
      'Real viewers for your YouTube videos through targeted Google Ads. Plans from $20, 300+ videos promoted, refund policy included.',
    url: 'https://www.fardintareque.com',
    siteName: 'Fardin Ad Works',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YouTube Video Promotion via Google Ads | Fardin Ad Works',
    description:
      'Real viewers for your YouTube videos through targeted Google Ads. Plans from $20, 300+ videos promoted, refund policy included.',
  },
  verification: {
    google: 'XHzngwsD8b7azaYV9DYJjhCUTEtDKELwCI1UUwVjrqU',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.fardintareque.com/#website',
        url: 'https://www.fardintareque.com',
        name: 'Fardin Ad Works',
        description: 'Targeted Google Ads YouTube Video Promotion & Algorithmic Growth',
        publisher: {
          '@id': 'https://www.fardintareque.com/#person',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.fardintareque.com/#organization',
        name: 'Fardin Ad Works',
        url: 'https://www.fardintareque.com',
        logo: 'https://www.fardintareque.com/fardin-ad-works-logo.png',
        sameAs: [
          'https://bd.linkedin.com/in/fardintareque',
          'https://www.instagram.com/fardin_tareque_/',
          'https://www.facebook.com/fardintarequeshuvo',
        ],
      },
      {
        '@type': 'Person',
        '@id': 'https://www.fardintareque.com/#person',
        name: 'Fardin Tareque',
        url: 'https://www.fardintareque.com',
        jobTitle: 'YouTube Video Promotion Specialist',
        sameAs: [
          'https://bd.linkedin.com/in/fardintareque',
          'https://www.instagram.com/fardin_tareque_/',
          'https://www.facebook.com/fardintarequeshuvo',
        ],
      },
      {
        '@type': 'SiteNavigationElement',
        name: 'Promotion Pricing ($20 - $105)',
        description: 'Transparent campaign tiers: Starter $20, Growth $45, and Advanced $105.',
        url: 'https://www.fardintareque.com/#pricing',
      },
      {
        '@type': 'SiteNavigationElement',
        name: 'Verified Case Studies',
        description: 'Real audience proof and YouTube Studio analytics verification.',
        url: 'https://www.fardintareque.com/#proofs',
      },
      {
        '@type': 'SiteNavigationElement',
        name: 'Live Order Tracker',
        description: 'Track real-time Google Ads campaign progress and delivery percentages.',
        url: 'https://www.fardintareque.com/#tracker',
      },
      {
        '@type': 'SiteNavigationElement',
        name: 'AI Channel Scanner',
        description: 'Instant YouTube channel and video compliance audit before booking.',
        url: 'https://www.fardintareque.com/#audit',
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.fardintareque.com/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are these views safe for my channel and monetization?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Campaigns run as official Google Ads in-feed video discovery ads, the same promotion tool used by brands, labels, and studios. Views come from real people who choose to click your video; there are no bots or click farms. No tactic can be guaranteed against future policy changes, so I keep campaigns within Google Ads and YouTube policies, and you can watch every metric live in your own YouTube Studio.',
            },
          },
          {
            '@type': 'Question',
            name: 'Will this hurt my audience retention or watch time percentage?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Unlike bot views that bounce within seconds, Google Ads discovery ads display your thumbnail to real users who choose to click and watch based on genuine interest. While overall engagement rate naturally moderates as audience scales, watch duration remains healthy and signals the recommendation algorithm.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you need login access or permissions to my YouTube channel?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Never. We only need the public URL of the YouTube video you want to promote. We configure all audience demographics, keywords, and placements externally inside Google Ads.',
            },
          },
          {
            '@type': 'Question',
            name: 'How quickly does a campaign start after booking?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Once you submit your video link and package, campaigns are set up and submitted for Google review within 12 to 24 hours. Once approved by Google (typically 4-12 hours), real niche-matched viewers begin watching immediately.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I target specific countries or demographic niches?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! We customize targeting based on your channel niche, language, and audience profile (e.g. US, UK, Canada, Australia, or worldwide). You can specify target locations and competitor channels when submitting your video.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I order through Fiverr instead of booking directly?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. The same three packages are listed on our Fiverr gig with Fiverr's buyer protection. You get the exact same Google Ads campaign either way. Booking direct just skips the marketplace fee.",
            },
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': 'https://www.fardintareque.com/#service',
        name: 'YouTube Video Promotion via Google Ads',
        serviceType: 'YouTube Video Promotion',
        provider: {
          '@id': 'https://www.fardintareque.com/#organization',
        },
        areaServed: 'Worldwide',
        url: 'https://www.fardintareque.com',
        description:
          'Real viewers for your YouTube videos through targeted Google Ads in-feed discovery campaigns. Plans from $20.',
      },
      {
        '@type': 'Product',
        name: 'YouTube In-Feed Discovery Promotion',
        description:
          'Targeted Google Ads discovery runs for authentic viewer retention and organic algorithmic spillover.',
        brand: {
          '@type': 'Brand',
          name: 'Fardin Ad Works',
        },
        offers: [
          {
            '@type': 'Offer',
            name: 'Starter Promotion',
            price: '20.00',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: 'https://www.fardintareque.com/#pricing',
          },
          {
            '@type': 'Offer',
            name: 'Growth Promotion',
            price: '45.00',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: 'https://www.fardintareque.com/#pricing',
          },
          {
            '@type': 'Offer',
            name: 'Advanced Promotion',
            price: '105.00',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: 'https://www.fardintareque.com/#pricing',
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#07090E] text-[#F1F5F9] relative selection:bg-[#FF4229] selection:text-white">
        <div className="bg-ambient-grid" aria-hidden="true" />
        <div
          className="fixed top-10 left-10 w-[500px] h-[500px] bg-[#FF4229]/10 rounded-full blur-[120px] pointer-events-none -z-10"
          aria-hidden="true"
        />
        <div
          className="fixed bottom-10 right-10 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10"
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}
