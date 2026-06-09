import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const SustainabilityCta = () => (
  <section className="section-spacing bg-white px-6 md:px-8">
    <motion.div
      className="container-max bg-[#0F2921] rounded-lg p-8 md:p-12 text-center relative overflow-hidden"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl md:text-3xl font-semibold text-white leading-tight mb-4 max-w-[680px] mx-auto">
        Ready to Start Your Sustainability Journey?
      </h2>
      <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-[540px] mx-auto mb-8">
        Join hundreds of forward-thinking companies using CarbonSync to drive real environmental change.
      </p>
      <div className="flex flex-wrap justify-center gap-3 w-full sm:w-auto">
        <button className="bg-white text-[#0F2921] border border-white hover:bg-slate-100 font-medium rounded px-5 py-2.5 text-xs transition-all flex items-center gap-1.5 justify-center">
          Get Started Now <ArrowRight size={14} />
        </button>
        <button className="bg-transparent border border-white/30 text-white hover:bg-white/10 font-medium rounded px-5 py-2.5 text-xs transition-all justify-center">
          Request a Demo
        </button>
      </div>
    </motion.div>
  </section>
);

export default SustainabilityCta;
