import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const SustainabilityCta = () => (
  <section className="relative overflow-hidden py-[60px] px-[5%] text-white">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=1920" alt="Forest Path" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 to-forest-deep/75" />
    </div>
    <motion.div
      className="max-w-[900px] mx-auto text-center relative z-10"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-white leading-tight tracking-tight mb-3">
        Ready to Start Your Sustainability Journey?
      </h2>
      <p className="text-base text-white/70 leading-relaxed max-w-[700px] mx-auto mb-6">
        Join hundreds of forward-thinking companies using CarbonSync to drive real environmental change.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <button className="bg-eco-green text-white border-none rounded-full font-bold text-base px-9 py-4 cursor-pointer inline-flex items-center gap-2 transition-all hover:bg-eco-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-eco-green/35 active:scale-95">
          Get Started Now
        </button>
        <button className="bg-white/12 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-base px-9 py-4 cursor-pointer inline-flex items-center gap-2 transition-all hover:bg-white/20 hover:-translate-y-0.5">
          Request a Demo
        </button>
      </div>
    </motion.div>
  </section>
);

export default SustainabilityCta;
