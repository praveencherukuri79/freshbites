import React from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { products } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';
import { ArrowLeft, CheckCircle2, Leaf, PackageCheck, Sparkles } from 'lucide-react';
import { MarketingButton } from '../components/marketing/MarketingButton';
import { FlavorChip, LaunchBadge } from '../components/marketing/ProductLabels';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="mb-4">Product Not Found</h2>
          <Link to="/products" className="text-brand-green hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="overflow-hidden bg-brand-page">
      <section className="relative px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
        <div className="absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-brand-mint/18 blur-3xl"></div>
        <div className="absolute right-[-8rem] top-40 h-80 w-80 rounded-full bg-brand-saffron/18 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="order-2 lg:order-1">
            <button
              onClick={() => navigate('/products')}
              className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-green/15 bg-white text-brand-ink shadow-sm transition hover:border-brand-green hover:text-brand-green"
              aria-label="Back to products"
            >
              <ArrowLeft size={19} />
            </button>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <LaunchBadge isLaunched={product.isLaunched} className="px-4 py-2 text-xs tracking-[0.18em]" />
              <span className="rounded-full border border-brand-gold/25 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-warning">
                {product.weight} showcase pack
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl text-brand-ink lg:text-7xl">{product.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-brand-body lg:text-xl">
              {product.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {product.flavors.map((flavor) => (
                <FlavorChip key={flavor} flavor={flavor} className="px-4 py-2 text-xs tracking-[0.16em]" />
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <MarketingButton
                to="/contact"
              >
                Contact Us
              </MarketingButton>
              <MarketingButton
                to="/products"
                variant="outline"
              >
                View Collection
              </MarketingButton>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="shadow-brand-hero relative rounded-[36px] border border-white bg-white p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-brand-accent-soft sm:aspect-[5/4] lg:aspect-[4/5]">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/55 via-transparent to-white/5"></div>
                <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/20 bg-white/15 p-5 text-white backdrop-blur-xl">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-brand-light-gold">
                    Premium blend profile
                  </p>
                  <p className="text-lg font-semibold leading-7">
                    Fresh aroma, polished packaging, and a rich Indian post-meal experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="surface-card p-6 lg:p-10">
            <p className="section-eyebrow">Product Story</p>
            <h2 className="section-title mb-5">About this blend</h2>
            <p className="body-copy">{product.longDescription}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="surface-card-sm p-5">
              <Leaf className="mb-4 text-brand-green" />
              <h3 className="mb-2 text-xl text-brand-ink">Natural Base</h3>
              <p className="text-sm leading-6 text-muted-foreground">Ingredient-led profile designed around familiar Indian freshness.</p>
            </div>
            <div className="surface-card-sm p-5">
              <Sparkles className="mb-4 text-brand-saffron" />
              <h3 className="mb-2 text-xl text-brand-ink">Premium Taste</h3>
              <p className="text-sm leading-6 text-muted-foreground">Balanced notes for a clean, memorable after-meal ritual.</p>
            </div>
            <div className="surface-card-sm p-5">
              <PackageCheck className="mb-4 text-brand-gold" />
              <h3 className="mb-2 text-xl text-brand-ink">Launch Ready</h3>
              <p className="text-sm leading-6 text-muted-foreground">Presented for a packaged food brand showcase, not an order page.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="shadow-brand-dark-section rounded-[32px] bg-brand-ink p-6 text-white lg:p-8">
            <h2 className="mb-6 text-4xl">Ingredients</h2>
            <ul className="space-y-4">
              {product.ingredients.map((ingredient) => (
                <li key={ingredient} className="flex gap-3 text-white/75">
                  <CheckCircle2 className="mt-1 shrink-0 text-brand-mint" size={18} />
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-6 lg:p-8">
            <h2 className="section-title mb-6">Benefits</h2>
            <ul className="space-y-4">
              {product.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 text-brand-body">
                  <CheckCircle2 className="mt-1 shrink-0 text-brand-green" size={18} />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="px-4 py-12 sm:px-6 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-eyebrow">More Products</p>
                <h2 className="section-title">Explore similar blends</h2>
              </div>
              <Link to="/products" className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-green">
                View all products
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
