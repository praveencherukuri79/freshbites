import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Leaf, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/about' },
  { label: 'Videos', to: '/videos' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const firstLink = mobileNavRef.current?.querySelector<HTMLAnchorElement>('a');
    firstLink?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-brand-green/10 bg-white/85 backdrop-blur-2xl">
        <div className="px-4 sm:px-6 lg:px-12">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between lg:h-20">
            <Link to="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-green text-white shadow-lg shadow-brand-green/20">
                <Leaf size={20} />
              </span>
              <span className="leading-none">
                <span className="block font-['Fraunces'] text-xl font-semibold tracking-[-0.04em] text-brand-ink">
                  FreshBite
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-brand-gold">
                  Mukhwas
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-2 rounded-full border border-brand-green/10 bg-white/80 p-1.5 shadow-sm md:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? 'bg-brand-green text-white shadow-md shadow-brand-green/20'
                        : 'text-brand-nav-muted hover:bg-brand-accent-soft hover:text-brand-green'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              ref={menuButtonRef}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-full border border-brand-green/15 bg-white p-3 text-brand-ink shadow-sm md:hidden"
              aria-controls="mobile-navigation"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-brand-ink/20 backdrop-blur-sm md:hidden" onClick={() => setIsMenuOpen(false)}>
          <nav
            ref={mobileNavRef}
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute left-4 right-4 top-20 rounded-[28px] border border-brand-green/10 bg-white p-4 shadow-2xl shadow-brand-ink/15"
            onClick={(event) => event.stopPropagation()}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-4 text-base font-bold ${
                    isActive ? 'bg-brand-green text-white' : 'text-brand-ink hover:bg-brand-accent-soft hover:text-brand-green'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      <div className="h-16 lg:h-20"></div>
    </>
  );
}
