import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How is the acrylic guard installed?',
    a: 'Installation is simple and takes less than 2 minutes. The guard comes with pre-attached velcro straps or hooks that rest on the top bezel of your TV, securing it perfectly without any tools or drilling.'
  },
  {
    q: 'Will it affect picture quality or remote control function?',
    a: 'Not at all. We use ultra-clear optical grade acrylic that ensures 100% transparency. It does not distort the picture, colors, or block remote control IR signals.'
  },
  {
    q: 'How do I clean the screen guard?',
    a: 'Simply use a microfiber cloth and a mild screen cleaner or water. Do not use harsh chemicals like Colin or alcohol-based cleaners, as they can damage the acrylic surface over time.'
  },
  {
    q: 'Which thickness should I choose?',
    a: 'It is preferable to use 3mm for TVs up to 43 inches, as it provides adequate protection without excess weight. For 50 inches and above, 4mm is highly preferable for maximum structural integrity against impacts.'
  },
  {
    q: 'Is it really shatterproof?',
    a: 'Yes! Unlike glass, premium acrylic is highly impact-resistant and will not shatter into dangerous shards if hit hard by a toy or object.'
  },
  {
    q: 'Do you deliver to my location?',
    a: 'We deliver to most major cities and towns. You can add your location when sending us a WhatsApp enquiry, and our team will confirm delivery options for your area.'
  }
];

export function FAQ() {
  return (
    <section id="faq" className="page-width pb-16 md:pb-28">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.5fr]">
        <h2 className="section-title">Questions people ask us</h2>

        <div className="border-b border-line">
          {FAQS.map((faq, index) => (
            <details key={faq.q} name="faq" open={index === 0} className="faq-item border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-xl font-semibold leading-snug md:text-2xl">
                {faq.q}
                <ChevronDown className="faq-chevron shrink-0 transition-transform" size={24} aria-hidden="true" />
              </summary>
              <p className="max-w-[62ch] pb-6 leading-relaxed text-ink-soft">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
