import { memo } from 'react';
import { ShieldCheck, Phone, Mail } from 'lucide-react';

export const Footer = memo(function Footer() {
  return (
    <footer className="spatial-glass relative z-10 pt-16 pb-8 border-t border-border mt-12">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16 border-b border-primary/10 pb-12">
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary text-background flex items-center justify-center">
              <ShieldCheck size={24} />
            </div>
            <div>
              <span className="font-display font-bold text-2xl leading-none text-primary block">SafeView</span>
              <span className="text-xs font-semibold text-primary/70 tracking-widest uppercase">Acrylics</span>
            </div>
          </div>
          <p className="text-primary/70 font-body max-w-sm">
            Premium LCD/LED TV Screen Protection Guards. Made from high-quality acrylic to keep your screens safe from accidental damage, scratches, and daily wear.
          </p>
        </div>

        <div>
          <h2 className="font-heading font-bold text-lg mb-6 text-primary">Quick Links</h2>
          <ul className="flex flex-col gap-4 text-primary/70">
            <li><a href="#product" className="hover:text-primary transition-colors">Product Showcase</a></li>
            <li><a href="#calculator" className="hover:text-primary transition-colors">Pricing Calculator</a></li>
            <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading font-bold text-lg mb-6 text-primary">Contact</h2>
          <ul className="flex flex-col gap-4 text-primary/70">
            <li className="flex items-center gap-3">
              <Phone size={18} aria-hidden="true" />
              <span>9537217536</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} aria-hidden="true" />
              <span>8866604889 (WhatsApp)</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} aria-hidden="true" />
              <a href="mailto:rahul9006pip@gmail.com" className="hover:text-primary transition-colors">
                rahul9006pip@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-1 lg:col-span-1 flex flex-col items-start lg:items-end">
          <h2 className="font-heading font-bold text-lg mb-6 text-primary w-full text-left lg:text-right">Digital Business Card</h2>
          <div className="relative group rounded-xl overflow-hidden shadow-2xl border border-border w-full max-w-[280px]">
            <img
              src="/images/card.webp"
              alt="SafeView Acrylics Business Card"
              loading="lazy"
              decoding="async"
              width={280}
              height={158}
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" aria-hidden="true"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-primary/10 text-center text-primary/50 text-sm">
        <p>&copy; {new Date().getFullYear()} SafeView Acrylics. All rights reserved.</p>
      </div>
    </footer>
  );
});
