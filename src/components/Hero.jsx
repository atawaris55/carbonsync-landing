import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 600], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-[-15%] z-0 will-change-transform" style={{ y: heroBgY }}>
        <img src="/hero_forest.png" alt="" className="w-full h-full object-cover" style={{ filter: 'hue-rotate(45deg) saturate(1.2)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/50 to-forest-deep/80" />
      </motion.div>

      <motion.div className="relative z-10 text-center max-w-[900px] px-[5%]" style={{ opacity: heroOpacity }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
          <span className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs font-bold tracking-widest uppercase mb-6">
            Intelligence for a Greener Future
          </span>
          <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold text-white leading-[1.08] tracking-tight mb-4">
            Powering a <span className="text-eco-green">Greener Future</span> with Intelligent Insights
          </h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-block bg-gradient-to-r from-eco-green to-eco-hover text-white px-6 py-2 rounded-lg font-heading font-extrabold tracking-wide mb-4 shadow-lg shadow-eco-green/40"
          >
            FROM CARBON ACCOUNTING TO OFFSETTING ALL AT ONE PLATFORM
          </motion.div>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-white/75 leading-relaxed max-w-[650px] mx-auto mb-6">
            AI-driven sustainability analytics and carbon accounting platform for the modern enterprise.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 max-sm:flex-col max-sm:items-stretch">
            <button className="bg-eco-green text-white border-none rounded-full font-bold text-base px-9 py-4 cursor-pointer inline-flex items-center gap-2 transition-all hover:bg-eco-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-eco-green/35 active:scale-95">
              Get Started <ArrowRight size={18} />
            </button>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="hidden md:flex items-center justify-center"
            >
              <div className="w-5 h-8 border-2 border-white/40 rounded-full flex justify-center pt-1.5">
                <div className="w-[2.5px] h-1.5 bg-white/70 rounded-full" />
              </div>
            </motion.div>
            <button className="bg-white/12 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-base px-9 py-4 cursor-pointer inline-flex items-center gap-2 transition-all hover:bg-white/20 hover:-translate-y-0.5">
              Explore Dashboard
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
