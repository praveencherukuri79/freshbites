import React, { type FormEvent, useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MarketingButton } from '../components/marketing/MarketingButton';
import { PageHero } from '../components/marketing/PageHero';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="page-shell">
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Send a launch enquiry, retail request, or distribution note. This is a showcase website, not an ordering flow."
      />

      <section className="px-4 pb-16 sm:px-6 lg:px-12 lg:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="surface-card p-5 sm:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="marketing-label">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="marketing-input min-h-12 w-full"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="marketing-label">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="marketing-input min-h-12 w-full"
                  placeholder="Your phone number"
                />
              </div>

              <div>
                <label htmlFor="email" className="marketing-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="marketing-input min-h-12 w-full"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="marketing-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="marketing-input w-full resize-none py-4"
                  placeholder="Tell us how we can help you"
                />
              </div>

              <button type="submit" className="cta-base cta-dark w-full">
                SEND MESSAGE
              </button>
              <p className="text-sm font-semibold text-brand-green" role="status" aria-live="polite">
                {isSubmitted ? 'Thanks. Your enquiry has been received.' : ''}
              </p>
            </form>
          </div>

          <div className="shadow-brand-dark-panel rounded-[32px] bg-brand-ink p-6 text-white lg:p-8">
            <MarketingButton
              href="https://wa.me/919876543210"
              className="mb-8 px-6"
            >
              <MessageCircle size={18} className="mr-2" />
              WhatsApp Us
            </MarketingButton>
            <div className="space-y-8">
            <div>
              <h3 className="mb-3 flex items-center gap-2 font-['Manrope'] text-xs font-extrabold uppercase tracking-[0.22em] text-brand-gold"><Mail size={16} /> Email</h3>
              <p className="text-white/70">info@freshbite.com</p>
              <p className="text-white/70">support@freshbite.com</p>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 font-['Manrope'] text-xs font-extrabold uppercase tracking-[0.22em] text-brand-gold"><Phone size={16} /> Phone</h3>
              <p className="text-white/70">+91 98765 43210</p>
              <p className="text-white/70">+91 98765 43211</p>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 font-['Manrope'] text-xs font-extrabold uppercase tracking-[0.22em] text-brand-gold"><MapPin size={16} /> Address</h3>
              <p className="leading-relaxed text-white/70">
                FreshBite Mukhwas Private Limited<br />
                123 Spice Market Road<br />
                Mumbai, Maharashtra 400001<br />
                India
              </p>
            </div>

            <div>
              <h3 className="mb-3 font-['Manrope'] text-xs font-extrabold uppercase tracking-[0.22em] text-brand-gold">Business Hours</h3>
              <div className="space-y-2 text-white/70">
                <p className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </p>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
