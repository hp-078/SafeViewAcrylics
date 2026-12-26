import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { ButtonLink } from './ui/Button';

const NAV_LINKS = [
  { name: 'How it fits', href: '#product' },
  { name: 'Prices', href: '#pricing' },
  { name: 'Questions', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="page-width flex h-18 items-center justify-between gap-4">
        <a href="/" aria-label="SafeView Acrylics home" className="rounded-2xl">
          <Logo />
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="mr-2 hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 font-medium text-ink transition-colors hover:bg-wall"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <ButtonLink href="#calculator" className="hidden min-h-11 px-5 sm:inline-flex">
            Check price
          </ButtonLink>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full hover:bg-wall lg:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            {isMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b border-line bg-page shadow-xl lg:hidden"
        >
          <div className="page-width flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="py-3 font-display text-2xl font-semibold"
              >
                {link.name}
              </a>
            ))}
            <ButtonLink href="#calculator" onClick={closeMenu} className="mt-3 sm:hidden">
              Check price
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
