import React from 'react';
import { SITE_ORIGIN } from '../routes';

const VIDEO_SRC = '/videos/pgblueprint-local-seo-walkthrough.mp4';
const POSTER_SRC = '/videos/pgblueprint-local-seo-walkthrough.webp';
const TITLE = 'How we get local businesses found on Google';
const DESCRIPTION =
  'A one-minute walkthrough of how PGBlueprint gets an Orange County service business found: the domain, a fast mobile website, a Google Business Profile and a spot in the Google Maps 3-pack.';

const videoSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: TITLE,
  description: DESCRIPTION,
  thumbnailUrl: [`${SITE_ORIGIN}${POSTER_SRC}`],
  contentUrl: `${SITE_ORIGIN}${VIDEO_SRC}`,
  uploadDate: '2026-12-15',
  duration: 'PT1M7S',
  inLanguage: 'en-US',
  publisher: { '@type': 'Organization', name: 'PGBlueprint', url: SITE_ORIGIN },
};

const STEPS = [
  'Find and register the right domain name.',
  'Build a fast, mobile-first website with city and service pages, schema markup and tap-to-call.',
  'Set up the Google Business Profile with the right categories, service areas, hours, photos and a review system.',
  'Show up in the Google Maps 3-pack when nearby customers search, so more calls come to you.',
];

/** Home page walkthrough video. preload="none" keeps the file from downloading until it is played. */
export const HomeVideo: React.FC = () => (
  <section aria-labelledby="home-video-heading" className="space-y-5">
    <div className="max-w-3xl">
      <h2 id="home-video-heading" className="text-2xl sm:text-3xl font-black text-stone-900">
        {TITLE}
      </h2>
      <p className="text-sm sm:text-base text-stone-600 mt-2 leading-relaxed">
        Watch how local SEO, a website built to rank and a Google Business Profile work together to bring in calls.
      </p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6 items-start">
      <div className="rounded-3xl overflow-hidden border border-[#dceaf3] bg-[#0b1d3a] shadow-xs">
        <video
          className="w-full h-auto block aspect-video"
          controls
          preload="none"
          playsInline
          poster={POSTER_SRC}
          width={1280}
          height={720}
          aria-describedby="home-video-summary"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
          Your browser can't play this video.{' '}
          <a href={VIDEO_SRC} className="underline">Download the walkthrough (MP4)</a>.
        </video>
      </div>
      <div id="home-video-summary" className="bg-white border border-[#dceaf3] rounded-3xl p-5 sm:p-6 shadow-xs">
        <h3 className="font-black text-stone-900">What the video covers</h3>
        <ol className="mt-3 space-y-2 list-decimal list-inside text-sm text-stone-600 leading-relaxed">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-stone-500 leading-relaxed">
          Captions are built into the video. The business, phone number and figures shown are an illustrative
          example, not real client data.
        </p>
      </div>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
  </section>
);
