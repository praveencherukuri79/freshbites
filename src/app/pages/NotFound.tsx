import React from 'react';
import { Link } from 'react-router';

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-brand-page px-6">
      <div className="text-center max-w-2xl">
        <h1 className="mb-8 text-9xl text-brand-ink lg:text-[12rem]">404</h1>
        <h2 className="mb-6 text-3xl text-brand-ink lg:text-5xl">Page Not Found</h2>
        <p className="mb-12 text-xl text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="cta-base cta-dark px-10 lg:px-14"
        >
          BACK TO HOME
        </Link>
      </div>
    </div>
  );
}
