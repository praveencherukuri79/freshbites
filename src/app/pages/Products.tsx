import React from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PageHero } from '../components/marketing/PageHero';

export function Products() {
  return (
    <div className="page-shell">
      <PageHero
        eyebrow="Our Products"
        title="Premium mukhwas collection"
        description="Eight launch-ready flavors presented as a clean product showcase with badges, fresh imagery, and flavor notes."
      />

      <section className="px-4 pb-16 sm:px-6 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
