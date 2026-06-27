import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

// Stable outside component — prevents recreation on each render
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

// Collapse animation config — stable object, not recreated each render
const collapseVariants = {
  initial: { height: 0, opacity: 0 },
  animate: { height: 'auto', opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { duration: 0.3 },
};

export const FAQ = memo(function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative z-10" id="faq">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto mb-12 spatial-glass p-6 md:p-8 rounded-3xl">
          <span className="font-serif italic text-xl md:text-2xl text-primary/80 -mb-2 md:-mb-3 relative z-10">
            Common
          </span>
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/40 leading-none pb-2">
            Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border border-border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'spatial-glass shadow-lg border-secondary/50' : 'bg-transparent hover:bg-black/20'}`}
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-question-${idx}`}
                >
                  <span className="font-heading font-bold text-lg text-primary pr-8">{faq.q}</span>
                  <ChevronDown
                    className={`text-primary transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                    size={20}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      role="region"
                      aria-labelledby={`faq-question-${idx}`}
                      {...collapseVariants}
                    >
                      <div className="px-6 pb-6 text-text-secondary">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
