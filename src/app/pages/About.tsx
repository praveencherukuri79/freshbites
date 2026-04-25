import React from 'react';
import { Leaf, PackageCheck, Sparkles } from 'lucide-react';
import { FeatureCard } from '../components/FeatureCard';
import { PageHero } from '../components/marketing/PageHero';

export function About() {
  return (
    <div className="page-shell">
      <PageHero
        eyebrow="Our Story"
        title="About FreshBite"
        description="Crafting premium mouth fresheners with traditional Indian flavor, modern taste, and hygienic care."
      />

      <section className="px-4 pb-12 sm:px-6 lg:px-12 lg:pb-20">
        <div className="surface-card mx-auto max-w-4xl p-6 lg:p-10">
          <h2 className="section-title mb-8">Our Story</h2>
          <div className="space-y-6 body-copy">
            <p>
              FreshBite was born from a passion for preserving traditional Indian flavors while embracing modern tastes and quality standards.
              We believe that the simple act of enjoying a mouth freshener after a meal should be an experience of freshness, flavor, and authenticity.
            </p>
            <p>
              Our journey began with a commitment to sourcing only the finest natural ingredients from trusted suppliers across India.
              Each variety in our collection is carefully crafted to bring you the perfect balance of taste, aroma, and digestive benefits.
            </p>
            <p>
              Today, FreshBite stands for quality, hygiene, and the authentic taste that brings joy to every moment.
              From our family to yours, we deliver freshness in every bite.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="section-title mb-10 text-center">Why Choose FreshBite</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <FeatureCard icon={Leaf} title="Natural Ingredients" description="Premium seeds, spices, and floral notes sourced for freshness and aroma." />
            <FeatureCard icon={Sparkles} title="Fresh Taste" description="Sweet, minty, digestive, and aromatic blends made for everyday refreshment." />
            <FeatureCard icon={PackageCheck} title="Hygienic Packing" description="Food-grade packaging direction designed to preserve quality and confidence." />
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-4xl rounded-[32px] bg-brand-ink p-6 text-center text-white lg:p-10">
          <h2 className="mb-6 text-4xl lg:text-5xl">Our Mission</h2>
          <p className="text-lg leading-8 text-white/70 lg:text-xl">
            To bring authentic, fresh, and premium mouth fresheners to every home, preserving traditional flavors
            while meeting modern quality standards. We're committed to creating moments of freshness and joy with
            every product we deliver.
          </p>
        </div>
      </section>
    </div>
  );
}
