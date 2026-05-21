import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Newsletter = () => (
  <section className="relative overflow-hidden py-[60px] px-[5%] text-white">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=1920" alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 to-forest-deep/75" />
    </div>
    <motion.div
      className="max-w-[700px] mx-auto text-center relative z-10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-white mb-4">
        Stay Ahead on Sustainability
      </h2>
      <p className="text-base text-white/70 leading-relaxed max-w-[600px] mx-auto mb-6">
        Get weekly insights on carbon regulations, ESG trends, and platform updates.
      </p>
      <form className="flex justify-center gap-3 max-w-[520px] mx-auto max-sm:flex-col"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="email"
          placeholder="Enter your work email"
          required
          className="flex-1 px-5 py-3.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white font-body text-base outline-none transition-all placeholder:text-white/50 focus:border-eco-green focus:shadow-[0_0_0_4px_rgba(76,175,80,0.2)]"
        />
        <button type="submit" className="bg-eco-green text-white border-none rounded-full font-bold text-base px-7 py-3.5 cursor-pointer inline-flex items-center gap-2 transition-all hover:bg-eco-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-eco-green/35 active:scale-95 whitespace-nowrap">
          <Send size={18} /> Subscribe
        </button>
      </form>
    </motion.div>
  </section>
);

export default Newsletter;
