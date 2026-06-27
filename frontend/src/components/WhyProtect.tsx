import { useState, memo } from 'react';
import { motion } from 'framer-motion';
import { Baby, Gamepad2, Hammer, Droplets, Cat, ShieldAlert, MousePointerClick } from 'lucide-react';

// Stable outside component — prevents recreation on each render
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6 } },
};

const risks = [
  { icon: <Baby className="w-10 h-10 text-secondary" />, title: 'Children & Kids', desc: 'Accidental hits or drawing on the screen. The leading cause of TV damage.', className: 'md:col-span-2 md:row-span-2 p-8 relative overflow-hidden', image: 'children.webp' },
  { icon: <Gamepad2 className="w-8 h-8 text-accent" />, title: 'Flying Toys', desc: 'Impact from indoor games.', className: 'p-6' },
  { icon: <Hammer className="w-8 h-8 text-primary" />, title: 'Accidental Hits', desc: 'Collisions during moving.', className: 'p-6' },
  { icon: <Droplets className="w-8 h-8 text-blue-500" />, title: 'Cleaning Damage', desc: 'Liquid damage from wet cleaning.', className: 'p-6' },
  { icon: <Cat className="w-8 h-8 text-orange-500" />, title: 'Pets', desc: 'Scratches from cats or dogs.', className: 'p-6' },
  { icon: <ShieldAlert className="w-8 h-8 text-red-500" />, title: 'Daily Wear', desc: 'General wear over years.', className: 'md:col-span-2 p-6' },
];

// Marquee images duplicated for seamless looping — pure CSS, no JS/Framer Motion
const MARQUEE_IMAGES = ['a.webp', 'b.webp', 'c.webp', 'd.webp', 'e.webp', 'f.webp', 'g.webp'];

const RiskCard = memo(function RiskCard({ risk, idx }: { risk: typeof risks[0], idx: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  if (!risk.image) {
    return (
      <motion.div variants={itemVariants} className={`spatial-glass rounded-2xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col justify-center ${risk.className} relative overflow-hidden`}>
        <div className="relative z-10">
          <div className="w-16 h-16 rounded-2xl neo-convex flex items-center justify-center mb-6">
            {risk.icon}
          </div>
          <h3 className={`font-heading font-bold text-primary mb-3 ${idx === 0 ? 'text-3xl' : 'text-xl'}`}>{risk.title}</h3>
          <p className={`text-text-primary/80 ${idx === 0 ? 'text-lg max-w-sm' : 'text-sm'}`}>{risk.desc}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={itemVariants}
      className={`relative [perspective:1000px] cursor-pointer ${risk.className} p-0`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative [transform-style:preserve-3d] transition-all duration-700"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Invisible spacer to preserve grid layout flow */}
        <div className="invisible p-8" aria-hidden="true">
          <div className="w-16 h-16 mb-6"></div>
          <h3 className={`font-heading font-bold mb-3 ${idx === 0 ? 'text-3xl' : 'text-xl'}`}>{risk.title}</h3>
          <p className="text-lg max-w-sm">{risk.desc}</p>
          <div className="mt-8">Click</div>
        </div>

        {/* Front Face */}
        <div className="absolute inset-0 spatial-glass rounded-2xl hover:-translate-y-2 hover:shadow-2xl transition-transform duration-300 flex flex-col justify-center p-8 [backface-visibility:hidden]">
          <div className="relative z-10 h-full flex flex-col justify-center">
            <div className="w-16 h-16 rounded-2xl neo-convex flex items-center justify-center mb-6">
              {risk.icon}
            </div>
            <h3 className={`font-heading font-bold text-primary mb-3 ${idx === 0 ? 'text-3xl' : 'text-xl'}`}>{risk.title}</h3>
            <p className={`text-text-primary/80 ${idx === 0 ? 'text-lg max-w-sm' : 'text-sm'}`}>{risk.desc}</p>
            <p className="mt-auto pt-6 text-xs text-primary/50 font-bold tracking-widest uppercase flex items-center gap-2">
              <MousePointerClick size={14} /> Click to reveal image
            </p>
          </div>
        </div>

        {/* Back Face — image lazy-loaded (hidden until flip interaction) */}
        <div className="absolute inset-0 spatial-glass rounded-2xl hover:-translate-y-2 hover:shadow-2xl transition-transform duration-300 [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden">
          <img
            src={`/images/${risk.image}`}
            alt={risk.title}
            loading="lazy"
            decoding="async"
            width={400}
            height={400}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
            <p className="text-white font-bold tracking-widest uppercase text-sm flex items-center gap-2">
              <MousePointerClick size={14} /> Tap to flip back
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

export function WhyProtect() {
  return (
    <section className="py-24 relative z-10 bg-gradient-to-b from-yellow-500/5 to-yellow-600/5 dark:from-yellow-400/10 dark:to-yellow-500/10 overflow-hidden" id="why-protect" style={{ borderRadius: '50% / 80px' }}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto mb-12 spatial-glass p-6 md:p-8 rounded-3xl">
          <span className="font-serif italic text-xl md:text-2xl text-primary/80 -mb-2 md:-mb-3 relative z-10">
            Why
          </span>
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/40 leading-none pb-2">
            Protect Your TV?
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
          {risks.map((risk, idx) => (
            <RiskCard key={idx} risk={risk} idx={idx} />
          ))}
        </motion.div>

        {/* Pure-CSS Marquee — compositor-thread only, no JS, smooth 60fps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 w-full max-w-6xl mx-auto overflow-hidden relative rounded-3xl spatial-glass p-4 border border-border"
        >
          {/* Gradient fade edges */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[var(--color-card-glass)] to-transparent z-10 pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[var(--color-card-glass)] to-transparent z-10 pointer-events-none" aria-hidden="true" />

          {/* CSS marquee: duplicated images for seamless infinite loop */}
          <div className="marquee-track" aria-label="Product gallery">
            {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, i) => (
              <div key={i} className="relative w-64 md:w-80 h-48 md:h-64 flex-shrink-0 rounded-2xl overflow-hidden group" aria-hidden={i >= MARQUEE_IMAGES.length}>
                <img
                  src={`/images/${img}`}
                  alt={i < MARQUEE_IMAGES.length ? `TV Protection Example ${i + 1}` : ''}
                  loading="lazy"
                  decoding="async"
                  width={320}
                  height={256}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true"></div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
