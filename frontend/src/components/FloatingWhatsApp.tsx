import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './ui/WhatsAppIcon';
import { GENERAL_ENQUIRY_URL } from '../lib/whatsapp';

/** These sections have a WhatsApp button of their own, which this one would cover. */
const SECTIONS_WITH_OWN_BUTTON = '#calculator, #contact';

export function FloatingWhatsApp() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let visibleSections: ReadonlySet<Element> = new Set();
    // Counts a section once it reaches the lower part of the screen, where the button sits
    const observer = new IntersectionObserver(
      (entries) => {
        const changed = new Set(entries.map((entry) => entry.target));
        visibleSections = new Set([
          ...[...visibleSections].filter((section) => !changed.has(section)),
          ...entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target),
        ]);
        setIsHidden(visibleSections.size > 0);
      },
      { rootMargin: '-60% 0px 0px 0px' },
    );
    document.querySelectorAll(SECTIONS_WITH_OWN_BUTTON).forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={GENERAL_ENQUIRY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed bottom-4 right-4 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-[background-color,opacity,visibility] duration-200 hover:bg-whatsapp-dark md:bottom-6 md:right-6 md:size-16 ${
        isHidden ? 'invisible opacity-0' : ''
      }`}
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
