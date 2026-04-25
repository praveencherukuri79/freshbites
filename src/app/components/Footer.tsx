import React from 'react';
import { Link } from 'react-router';
import { Facebook, Instagram, Leaf, Youtube } from 'lucide-react';

const socialLinks = [
  { label: 'FreshBite on Instagram', href: 'https://www.instagram.com/', Icon: Instagram },
  { label: 'FreshBite on Facebook', href: 'https://www.facebook.com/', Icon: Facebook },
  { label: 'FreshBite on YouTube', href: 'https://www.youtube.com/', Icon: Youtube },
];

export function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gold text-brand-ink">
                <Leaf size={24} />
              </span>
              <span>
                <span className="block font-['Fraunces'] text-2xl font-semibold tracking-[-0.04em]">FreshBite</span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-brand-mint">Mukhwas</span>
              </span>
            </Link>
            <p className="mb-8 max-w-md text-base leading-7 text-white/70 lg:text-lg">
              Traditional mouth fresheners crafted with modern taste, fresh ingredients, and food-quality care.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/75 transition hover:border-brand-gold hover:text-brand-gold"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-['Manrope'] text-xs font-extrabold uppercase tracking-[0.28em] text-brand-gold">Quick Links</h3>
            <div className="space-y-4 text-sm font-semibold">
              <Link to="/#products" className="block text-white/70 transition-colors hover:text-white">
                Products
              </Link>
              <Link to="/#about" className="block text-white/70 transition-colors hover:text-white">
                About
              </Link>
              <Link to="/#videos" className="block text-white/70 transition-colors hover:text-white">
                Videos
              </Link>
              <Link to="/#contact" className="block text-white/70 transition-colors hover:text-white">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-['Manrope'] text-xs font-extrabold uppercase tracking-[0.28em] text-brand-gold">Contact</h3>
            <div className="space-y-4 text-sm leading-6 text-white/70">
              <p>Mumbai, Maharashtra</p>
              <p>India</p>
              <a href="mailto:info@freshbite.com" className="block transition-colors hover:text-white">info@freshbite.com</a>
              <a href="tel:+910000000000" className="block transition-colors hover:text-white">+91 00000 00000</a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/40">
            Copyright 2026 FreshBite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
