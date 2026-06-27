import { useState, useEffect, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { Card } from './ui/Card';
import { Check } from 'lucide-react';

const PRICING = {
  3: {
    32: 1200,
    43: 2100,
    50: 3000,
    55: 3500,
    65: 5200,
    75: 7500,
  },
  4: {
    32: 1400,
    43: 2400,
    50: 3500,
    55: 4000,
    65: 6000,
    75: 8000,
  }
} as const;

type SizeType = keyof typeof PRICING[3];
type ThicknessType = 3 | 4;

const SIZES: SizeType[] = [32, 43, 50, 55, 65, 75];

export const Calculator = memo(function Calculator() {
  const [size, setSize] = useState<SizeType>(55);
  const [thickness, setThickness] = useState<ThicknessType>(4);
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState(4000);

  // Auto recommend thickness
  useEffect(() => {
    if (size <= 43 && thickness === 4) {
      setThickness(3);
    } else if (size >= 50 && thickness === 3) {
      setThickness(4);
    }
  }, [size]);

  useEffect(() => {
    setPrice(PRICING[thickness][size]);
  }, [size, thickness]);

  const handleWhatsApp = useCallback(() => {
    const message = `Hello SafeView Acrylics,
*_"Don't Let One Throw Cost You a New TV"_*

I am interested in purchasing a TV Protection Guard.

TV Size: ${size}"
Thickness: ${thickness} mm
Price: ₹${price}
Location: ${location || 'Not Provided'}

Please contact me.

Thank You.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/918866604889?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
  }, [size, thickness, price, location]);

  // The TV size images use the same file for 75" as for 65"
  const tvImageSrc = `/images/${size === 75 ? 65 : size}inch.webp`;

  return (
    <section className="py-24 relative z-10" id="calculator">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto mb-12 spatial-glass p-6 md:p-8 rounded-3xl">
          <span className="font-serif italic text-xl md:text-2xl text-primary/80 -mb-2 md:-mb-3 relative z-10">
            Calculate
          </span>
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/40 leading-none pb-2">
            Your Price
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-10">
            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-xl text-primary">1. Select TV Size</h3>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={`h-14 rounded-xl font-numeric font-bold text-lg transition-all duration-300 ${size === s
                        ? 'neo-pressed text-secondary shadow-none'
                        : 'neo-flat text-text-primary/70 hover:text-primary'
                      }`}
                  >
                    {s}"
                  </button>
                ))}
              </div>
            </div>

            {/* Thickness Selection */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-xl text-primary">2. Select Thickness</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <button
                  onClick={() => setThickness(3)}
                  aria-pressed={thickness === 3}
                  className={`p-6 rounded-2xl text-left transition-all duration-300 relative ${thickness === 3
                      ? 'neo-pressed border border-secondary/30'
                      : 'neo-flat hover:-translate-y-1'
                    }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className={`font-heading font-bold text-2xl ${thickness === 3 ? 'text-secondary' : 'text-primary'}`}>3 mm</span>
                    {thickness === 3 && <div className="w-6 h-6 rounded-full neo-convex text-secondary flex items-center justify-center"><Check size={14} /></div>}
                  </div>
                  <span className="text-sm text-text-primary/70">Standard Protection</span>
                  {size <= 43 && (
                    <span className="absolute -top-3 right-4 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full">
                      Preferable
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setThickness(4)}
                  aria-pressed={thickness === 4}
                  className={`p-6 rounded-2xl text-left transition-all duration-300 relative ${thickness === 4
                      ? 'neo-pressed border border-secondary/30'
                      : 'neo-flat hover:-translate-y-1'
                    }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className={`font-heading font-bold text-2xl ${thickness === 4 ? 'text-secondary' : 'text-primary'}`}>4 mm</span>
                    {thickness === 4 && <div className="w-6 h-6 rounded-full neo-convex text-secondary flex items-center justify-center"><Check size={14} /></div>}
                  </div>
                  <span className="text-sm text-text-primary/70">Heavy Duty Protection</span>
                  {size >= 50 && (
                    <span className="absolute -top-3 right-4 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full">
                      Preferable
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Location (Optional) */}
            <div>
              <h3 className="font-heading font-bold text-xl text-primary mb-4">3. Delivery Location (Optional)</h3>
              <input
                type="text"
                placeholder="Enter your city or area..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full h-14 px-6 rounded-xl neo-pressed bg-transparent text-primary font-body focus:outline-none transition-colors border-none"
              />
            </div>
          </div>

          {/* Premium Summary Card */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32">
              <Card className="spatial-glass border-none rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true"></div>

                {/* Dynamic TV Image */}
                <div className="relative w-full h-56 mb-8 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={size}
                      src={tvImageSrc}
                      alt={`SafeView ${size} inch TV Guard`}
                      width={400}
                      height={224}
                      loading="lazy"
                      decoding="async"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="max-w-full max-h-full object-contain drop-shadow-2xl"
                    />
                  </AnimatePresence>
                </div>

                <h3 className="font-heading text-primary/80 text-lg mb-8 uppercase tracking-widest font-semibold">Your Configuration</h3>

                <div className="space-y-4 mb-8 relative z-10">
                  <div className="flex justify-between items-center border-b border-primary/10 pb-4">
                    <span className="text-primary/70">TV Size</span>
                    <span className="font-numeric font-bold text-xl text-primary">{size}"</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-primary/10 pb-4">
                    <span className="text-primary/70">Acrylic Thickness</span>
                    <span className="font-numeric font-bold text-xl text-primary">{thickness} mm</span>
                  </div>
                </div>

                <div className="mb-8 relative z-10 bg-[#0F172A] p-6 rounded-2xl">
                  <span className="text-white block mb-2 font-bold uppercase tracking-widest text-xs">Total Estimated Price</span>
                  <div className="flex items-start gap-2 text-white">
                    <span className="font-numeric text-3xl mt-2">₹</span>
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={price}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="font-numeric font-bold text-6xl text-white"
                      >
                        {price}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                <button
                  className="w-full flex items-center justify-center rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white border-none shadow-xl shadow-[#25D366]/20 gap-3 h-16 text-lg font-bold relative z-10 transition-colors"
                  onClick={handleWhatsApp}
                  aria-label="Send enquiry via WhatsApp"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>Send Enquiry via WhatsApp</span>
                </button>
                <p className="text-center text-primary/60 text-xs mt-6">
                  No payment required. Enquire now to confirm availability.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
