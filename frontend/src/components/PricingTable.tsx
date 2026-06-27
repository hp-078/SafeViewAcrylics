import { memo } from 'react';
import { motion } from 'framer-motion';

const PRICING_DATA = [
  { size: '32"', thickness3: 1200, thickness4: 1400, recommended: 3 },
  { size: '43"', thickness3: 2100, thickness4: 2400, recommended: 3 },
  { size: '50"', thickness3: 3000, thickness4: 3500, recommended: 4 },
  { size: '55"', thickness3: 3500, thickness4: 4000, recommended: 4 },
  { size: '65"', thickness3: 5200, thickness4: 6000, recommended: 4 },
  { size: '75"', thickness3: 7500, thickness4: 8000, recommended: 4 },
];

// Stable outside component — Framer Motion reads these by reference
const rowVariants = (idx: number) => ({
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: idx * 0.08 },
});

export const PricingTable = memo(function PricingTable() {
  return (
    <section className="py-24 relative z-10 bg-gradient-to-b from-yellow-500/5 to-yellow-600/5 dark:from-yellow-400/10 dark:to-yellow-500/10 overflow-hidden" id="pricing" style={{ borderRadius: '50% / 80px' }}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto mb-12 spatial-glass p-6 md:p-8 rounded-3xl">
          <span className="font-serif italic text-xl md:text-2xl text-primary/80 -mb-2 md:-mb-3 relative z-10">
            Transparent
          </span>
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/40 leading-none pb-2">
            Pricing
          </h2>
        </div>

        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-border shadow-xl spatial-glass">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/20 border-b border-border">
                  <th className="py-6 px-8 font-heading font-bold text-primary text-xl" scope="col">TV Size</th>
                  <th className="py-6 px-8 font-heading font-bold text-primary text-xl text-center" scope="col">3 mm Standard</th>
                  <th className="py-6 px-8 font-heading font-bold text-primary text-xl text-center" scope="col">4 mm Heavy Duty</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_DATA.map((row, idx) => (
                  <motion.tr
                    key={row.size}
                    {...rowVariants(idx)}
                    className="border-b border-border/50 hover:bg-bg-light/50 transition-colors"
                  >
                    <td className="py-6 px-8 font-numeric font-bold text-2xl text-primary">
                      {row.size}
                    </td>
                    <td className={`py-6 px-8 text-center relative ${row.recommended === 3 ? 'bg-accent/5' : ''}`}>
                      {row.recommended === 3 && (
                        <span className="absolute top-2 right-2 text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2 py-1 rounded-full">
                          Preferable
                        </span>
                      )}
                      <span className={`font-numeric text-xl inline-block px-3 py-1 rounded-lg ${row.recommended === 3 ? 'font-bold text-white bg-[#0F172A] shadow-lg' : 'text-text-secondary'}`}>₹{row.thickness3}</span>
                    </td>
                    <td className={`py-6 px-8 text-center relative ${row.recommended === 4 ? 'bg-primary/5' : ''}`}>
                      {row.recommended === 4 && (
                        <span className="absolute top-2 right-2 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-full">
                          Preferable
                        </span>
                      )}
                      <span className={`font-numeric text-xl inline-block px-3 py-1 rounded-lg ${row.recommended === 4 ? 'font-bold text-white bg-[#0F172A] shadow-lg' : 'text-text-secondary'}`}>₹{row.thickness4}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
});
