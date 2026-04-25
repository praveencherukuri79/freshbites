import React, { type FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Leaf, MessageCircle, PackageCheck, Play, ShieldCheck, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';
import { FeatureCard } from '../components/FeatureCard';
import { VideoCard } from '../components/VideoCard';
import { MarketingButton } from '../components/marketing/MarketingButton';
import { products } from '../data/products';

const playablePlaceholderVideo = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
];

const videoCards = [
  {
    caption: 'Packing process',
    image: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=700',
    videoUrl: playablePlaceholderVideo,
  },
  {
    caption: 'Fresh mix preparation',
    image: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=700',
    videoUrl: playablePlaceholderVideo,
  },
  {
    caption: 'Taste experience',
    image: 'https://images.unsplash.com/photo-1597612949739-30735becd27b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=700',
    videoUrl: playablePlaceholderVideo,
  },
];

export function Home() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="overflow-hidden bg-brand-page">
      <section className="relative px-4 pb-14 pt-6 sm:px-6 lg:px-12 lg:pb-24 lg:pt-10">
        <div className="absolute left-[-8rem] top-16 h-72 w-72 rounded-full bg-brand-mint/20 blur-3xl"></div>
        <div className="absolute right-[-6rem] top-72 h-72 w-72 rounded-full bg-brand-saffron/20 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-green/15 bg-white/80 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-brand-green shadow-sm">
              <Sparkles size={14} />
              Premium Indian Mukhwas
            </div>
            <h1 className="max-w-3xl text-5xl text-brand-ink sm:text-6xl lg:text-7xl xl:text-8xl">
              Freshness in Every Bite
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-brand-body sm:text-lg lg:text-xl">
              Traditional mouth fresheners crafted with modern taste, clean ingredients, and a polished food-quality experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MarketingButton
                href="#products"
              >
                View Products
                <ArrowRight size={17} className="ml-2" />
              </MarketingButton>
              <MarketingButton
                href="#contact"
                variant="outline"
              >
                Contact Us
              </MarketingButton>
            </div>
            <div className="mt-9 grid grid-cols-3 gap-3 max-w-lg">
              {['Natural ingredients', 'Fresh taste', 'Hygienic pack'].map((item) => (
                <div key={item} className="rounded-2xl border border-brand-green/10 bg-white/70 p-3 text-center shadow-sm">
                  <CheckCircle2 className="mx-auto mb-2 text-brand-green" size={18} />
                  <p className="text-[11px] font-bold leading-4 text-brand-body">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-4 top-12 z-10 rounded-full bg-brand-gold px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-xl rotate-[-6deg]">
              Ready for launch
            </div>
            <div className="shadow-brand-hero relative rounded-[36px] border border-white bg-white p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-brand-accent-soft">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1506368249639-73a05d6f6488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
                  alt="Colorful saunf and mouth freshener ingredients"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/65 via-brand-ink/5 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-brand-gold">Signature blend</p>
                  <h2 className="text-3xl text-white">Royal Saunf Mix</h2>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 right-2 rounded-[24px] border border-brand-green/10 bg-white p-4 shadow-2xl">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-gold">8 Flavours</p>
              <p className="font-['Fraunces'] text-2xl text-brand-ink">3 launched</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="px-4 py-14 sm:px-6 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-12">
            <div>
              <p className="section-eyebrow">Our Products</p>
              <h2 className="text-4xl text-brand-ink lg:text-6xl">A colorful range for every palate</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground lg:text-base">
              Rounded product cards, fresh imagery, flavor tags, and launch status for a clear presentation without ecommerce clutter.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-4 py-14 sm:px-6 lg:px-12 lg:py-24">
        <div className="shadow-brand-hero-strong mx-auto max-w-7xl rounded-[36px] bg-brand-ink p-5 text-white lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:items-center">
              <div className="relative min-h-[360px] overflow-hidden rounded-[28px] bg-brand-accent-soft">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1000"
                alt="Premium Indian spices and seeds"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 to-transparent"></div>
              <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/15 bg-white/12 p-5 backdrop-blur-xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-brand-gold">Brand story</p>
                <p className="mt-2 text-lg leading-7 text-white/90">Rooted in traditional Indian refreshment rituals, refined for modern packaged food shelves.</p>
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.26em] text-brand-mint">About Us</p>
              <h2 className="text-4xl lg:text-6xl">Traditional recipes, modern freshness.</h2>
              <p className="mt-5 text-base leading-8 text-white/70 lg:text-lg">
                FreshBite presents mukhwas as a premium everyday ritual: carefully selected seeds, spices, floral notes, and cooling flavors packed with hygiene and consistency. The brand is built for launch-ready shelf appeal, not online ordering.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/10 p-4">
                  <Leaf className="mb-3 text-brand-mint" />
                  <p className="font-bold">Natural Ingredients</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/10 p-4">
                  <Sparkles className="mb-3 text-brand-saffron" />
                  <p className="font-bold">Fresh Taste</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/10 p-4">
                  <PackageCheck className="mb-3 text-brand-gold" />
                  <p className="font-bold">Hygienic Packing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          <FeatureCard icon={Leaf} title="Natural Ingredients" description="Fennel, cardamom, rose, mint, cumin, and dry fruit notes selected for freshness and aroma." />
          <FeatureCard icon={Sparkles} title="Fresh Taste" description="Balanced sweet, minty, digestive, and floral profiles designed for a memorable post-meal ritual." />
          <FeatureCard icon={ShieldCheck} title="Hygienic Packing" description="A clean packaged-food presentation with sealed freshness and confident shelf appeal." />
        </div>
      </section>

      <section id="videos" className="px-4 py-14 sm:px-6 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="section-eyebrow">Videos</p>
              <h2 className="text-4xl text-brand-ink lg:text-6xl">Reels-ready brand moments</h2>
            </div>
            <Play className="hidden text-brand-gold md:block" size={44} />
          </div>
          <div className="grid grid-cols-1 gap-5 min-[430px]:grid-cols-3 lg:gap-7">
            {videoCards.map((video) => (
              <VideoCard key={video.caption} {...video} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-14 sm:px-6 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="shadow-brand-panel rounded-[32px] bg-brand-accent-soft p-6 lg:p-8">
            <p className="section-eyebrow">Contact</p>
            <h2 className="section-title">Let us know where FreshBite should go next.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              For distributor interest, retail placement, launch enquiries, or brand collaborations.
            </p>
            <MarketingButton
              href="https://wa.me/910000000000"
              className="mt-7 px-6"
            >
              <MessageCircle size={18} className="mr-2" />
              WhatsApp Us
            </MarketingButton>
            <div className="mt-8 space-y-4 text-sm leading-6 text-brand-body">
              <p><strong className="text-brand-ink">Email:</strong> info@freshbite.com</p>
              <p><strong className="text-brand-ink">Phone:</strong> +91 00000 00000</p>
              <p><strong className="text-brand-ink">Location:</strong> Mumbai, Maharashtra, India</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="surface-card p-5 sm:p-6 lg:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="sr-only" htmlFor="home-contact-name">Name</label>
              <input
                id="home-contact-name"
                name="name"
                required
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                className="marketing-input min-h-12"
                placeholder="Name"
              />
              <label className="sr-only" htmlFor="home-contact-phone">Phone</label>
              <input
                id="home-contact-phone"
                name="phone"
                required
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                className="marketing-input min-h-12"
                placeholder="Phone"
              />
              <label className="sr-only" htmlFor="home-contact-email">Email</label>
              <input
                id="home-contact-email"
                name="email"
                required
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                className="marketing-input min-h-12 sm:col-span-2"
                placeholder="Email"
              />
              <label className="sr-only" htmlFor="home-contact-message">Message</label>
              <textarea
                id="home-contact-message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                className="marketing-input py-4 sm:col-span-2"
                placeholder="Message"
              />
            </div>
            <button
              type="submit"
              className="cta-base cta-dark mt-5 w-full sm:w-auto"
            >
              Submit
            </button>
            <p className="mt-4 text-sm font-semibold text-brand-green" role="status" aria-live="polite">
              {isSubmitted ? 'Thanks. Your enquiry has been received.' : ''}
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
