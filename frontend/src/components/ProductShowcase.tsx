import { memo } from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { Maximize, Layers } from 'lucide-react';

// Stable outside component — no recreation on re-renders
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const ProductShowcase = memo(function ProductShowcase() {
  return (
    <section className="py-24 relative z-10" id="product">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto mb-12 spatial-glass p-6 md:p-8 rounded-3xl">
          <span className="font-serif italic text-xl md:text-2xl text-primary/80 -mb-2 md:-mb-3 relative z-10">
            Precision Crafted
          </span>
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/40 leading-none pb-2">
            Protection
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Visual Showcase */}
          <motion.div variants={itemVariants} className="relative group perspective-1000">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 transform-style-3d group-hover:rotate-x-2 group-hover:rotate-y-2">
              <img
                src="/images/hero_tv.webp"
                alt="SafeView Acrylic TV Screen Guard on a TV"
                loading="lazy"
                decoding="async"
                width={800}
                height={450}
                className="w-full h-full object-cover"
              />
              {/* Reflection Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/40 mix-blend-overlay" aria-hidden="true"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" aria-hidden="true"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-display font-bold text-2xl tracking-wide">SafeView Shield</p>
                <p className="text-white/80 text-sm">Ultra-Clear Optical Grade</p>
              </div>
            </div>
          </motion.div>

          {/* Details & Thickness Comparison */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="font-heading font-bold text-3xl text-primary">Choose Your Shield</h3>
            <p className="text-text-secondary">
              We offer two distinct thickness options, carefully calibrated for different screen sizes and environments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <Card className="spatial-glass border-none hover:neo-pressed transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl neo-convex flex items-center justify-center text-primary">
                    <Maximize size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-xl text-primary">3 mm</h4>
                    <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Standard</span>
                  </div>
                </div>
                <p className="text-sm text-text-primary/80">
                  Perfect for smaller displays up to 43". Offers excellent scratch protection while maintaining a minimalist profile.
                </p>
              </Card>

              <Card className="spatial-glass border-none hover:neo-pressed transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl neo-convex flex items-center justify-center text-accent">
                    <Layers size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-xl text-primary">4 mm</h4>
                    <span className="text-xs font-semibold text-accent uppercase tracking-wider">Heavy Duty</span>
                  </div>
                </div>
                <p className="text-sm text-text-primary/80">
                  Preferable for 50" and larger TVs. Maximum impact resistance for busy households with kids or pets.
                </p>
              </Card>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});
