import React from 'react';
import { Play } from 'lucide-react';
import { VideoCard } from '../components/VideoCard';
import { MarketingButton } from '../components/marketing/MarketingButton';
import { PageHero } from '../components/marketing/PageHero';

const playablePlaceholderVideo = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
];

export function Videos() {
  const videos = [
    {
      caption: 'Fresh mix preparation',
      image: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      videoUrl: playablePlaceholderVideo,
    },
    {
      caption: 'Quality selection',
      image: 'https://images.unsplash.com/photo-1701189975842-591ebd1e26a2?w=600',
      videoUrl: playablePlaceholderVideo,
    },
    {
      caption: 'Hygienic packing',
      image: 'https://images.unsplash.com/photo-1649433174107-16d7e86177fc?w=600',
      videoUrl: playablePlaceholderVideo,
    },
    {
      caption: 'Taste experience',
      image: 'https://images.unsplash.com/photo-1597612949739-30735becd27b?w=600',
      videoUrl: playablePlaceholderVideo,
    },
    {
      caption: 'Behind the scenes',
      image: 'https://images.unsplash.com/photo-1672632426010-6fda4358bb6b?w=600',
      videoUrl: playablePlaceholderVideo,
    },
    {
      caption: 'Our process',
      image: 'https://images.unsplash.com/photo-1668364227353-395c06544233?w=600',
      videoUrl: playablePlaceholderVideo,
    }
  ];

  return (
    <div className="page-shell">
      <PageHero
        eyebrow="Video Gallery"
        title="Behind the Scenes"
        description="Watch how we prepare and pack our premium mouth fresheners with care"
      />

      <section className="px-4 pb-16 sm:px-6 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {videos.map((video) => (
              <VideoCard key={video.caption} {...video} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 text-center sm:px-6 lg:px-12 lg:pb-24">
        <div className="surface-card mx-auto max-w-4xl p-6 lg:p-10">
        <Play className="mx-auto mb-4 text-brand-gold" size={44} />
        <h2 className="section-title mb-5">Follow Our Journey</h2>
        <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-muted-foreground">
          Stay updated with our latest videos and behind-the-scenes content
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <MarketingButton
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            variant="dark"
          >
            INSTAGRAM
          </MarketingButton>
          <MarketingButton
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            YOUTUBE
          </MarketingButton>
        </div>
        </div>
      </section>
    </div>
  );
}
