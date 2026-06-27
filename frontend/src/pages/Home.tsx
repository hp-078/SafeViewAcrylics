import { useState, useEffect, lazy, Suspense, memo } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Shield, Sparkles, Hammer, ArrowRight } from 'lucide-react';

// Lazy-load all below-the-fold sections — they parse & execute after the hero renders
const WhyProtect = lazy(() => import('../components/WhyProtect').then(m => ({ default: m.WhyProtect })));
const ProductShowcase = lazy(() => import('../components/ProductShowcase').then(m => ({ default: m.ProductShowcase })));
const Calculator = lazy(() => import('../components/Calculator').then(m => ({ default: m.Calculator })));
const PricingTable = lazy(() => import('../components/PricingTable').then(m => ({ default: m.PricingTable })));
const FAQ = lazy(() => import('../components/FAQ').then(m => ({ default: m.FAQ })));

// Framer Motion variant objects are stable — define outside component to avoid recreation
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const heroImages = [
  '/images/angle1.webp',
  '/images/angle2.webp',
  '/images/angle3.webp',
];

// Thin loading placeholder — prevents layout shift while lazy chunks load
function SectionSkeleton() {
  return <div className="py-24" aria-hidden="true" />;
}

export const Home = memo(function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="pt-24 min-h-screen pb-20 relative z-0">
      {/* Aurora Background */}
      <div className="aurora-container" aria-hidden="true">
        <div className="aurora-blob aurora-1"></div>
        <div className="aurora-blob aurora-2"></div>
        <div className="aurora-blob aurora-3"></div>
      </div>
      
      <section className="container mx-auto px-6 md:px-12 py-12 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text Content */}
          <motion.div
            className="flex flex-col items-start text-left relative z-10 spatial-glass p-8 md:p-12 rounded-3xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full neo-pressed text-primary font-semibold text-sm mb-6">
              <Sparkles size={16} className="text-accent" />
              <span>Premium Protection Guard</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display font-black text-6xl md:text-[5.5rem] mb-6 tracking-tighter leading-[0.95] text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/40"
            >
              TV Protection <br />Guard
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-text-primary/90 text-xl md:text-2xl max-w-xl mb-10 leading-relaxed font-heading font-medium tracking-tight"
            >
              LCD/LED Tv screen protection guard - made from acrylic sheet
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" variant="primary" className="gap-2 w-full sm:w-auto" onClick={() => window.location.href = '#calculator'}>
                Calculate Price <ArrowRight size={20} />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto" onClick={() => window.location.href = '#product'}>
                View Features
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 mt-12 pt-12 border-t border-border w-full">
              <div className="flex items-center gap-2 text-text-primary font-semibold text-sm">
                <Shield className="text-success" size={20} />
                <span>Shatterproof</span>
              </div>
              <div className="flex items-center gap-2 text-text-primary font-semibold text-sm">
                <Sparkles className="text-accent" size={20} />
                <span>Crystal Clear</span>
              </div>
              <div className="flex items-center gap-2 text-text-primary font-semibold text-sm">
                <Hammer className="text-primary" size={20} />
                <span>Impact Resistant</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Image/Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative flex justify-center items-center h-[500px] md:h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-primary/5 rounded-3xl -rotate-3 scale-95 blur-2xl z-0" aria-hidden="true"></div>
            <div className="relative z-10 w-full h-[400px] sm:h-[500px] md:h-[600px] max-w-[600px] rounded-2xl overflow-hidden shadow-2xl border border-white/50 bg-white/50 backdrop-blur-sm">
              <AnimatePresence>
                <motion.img
                  key={currentImageIndex}
                  src={heroImages[currentImageIndex]}
                  alt="SafeView Acrylic TV Guard"
                  width={600}
                  height={600}
                  className="absolute inset-0 w-full h-full object-contain transform hover:scale-105 transition-transform duration-700 p-8"
                  // First image: eager + high priority (preloaded in <head>); rest: lazy
                  loading={currentImageIndex === 0 ? 'eager' : 'lazy'}
                  fetchPriority={currentImageIndex === 0 ? 'high' : 'auto'}
                  decoding="async"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </AnimatePresence>

              {/* Carousel Indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-black/20 backdrop-blur-md px-3 py-2 rounded-full">
                {heroImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentImageIndex === idx ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Go to image ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Floating Glass Card */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute bottom-6 right-6 spatial-glass p-4 rounded-2xl shadow-xl flex items-center gap-4 md:flex z-30"
              >
                <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center text-success">
                  <Shield size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">100% Safe</p>
                  <p className="text-xs font-semibold text-primary/80">For kids &amp; pets</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Below-fold sections: lazy-loaded, each wrapped in Suspense */}
      <Suspense fallback={<SectionSkeleton />}>
        <Calculator />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <WhyProtect />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ProductShowcase />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <PricingTable />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <FAQ />
      </Suspense>
    </main>
  );
});
