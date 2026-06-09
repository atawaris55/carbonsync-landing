import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Newsletter = () => (
  <section className="relative overflow-hidden section-spacing px-6 md:px-8 bg-bg-secondary">
    <motion.div
      className="max-w-[700px] text-left relative z-10"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="section-title">
        Stay Ahead on Sustainability
      </h2>
      <p className="text-xs md:text-sm text-text-secondary leading-relaxed max-w-[560px] mb-6">
        Get weekly insights on carbon regulations, ESG trends, and platform updates.
      </p>
      <form className="flex gap-3 max-w-[520px] max-sm:flex-col"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="email"
          placeholder="Enter your work email"
          required
          className="flex-1 px-4 py-2.5 rounded border border-slate-200 bg-white text-text-primary text-xs outline-none transition-all placeholder:text-text-muted/50 focus:border-primary-green"
        />
        <button type="submit" className="btn-primary text-xs px-5 py-2.5 whitespace-nowrap">
          <Send size={12} /> Subscribe
        </button>
      </form>
      <p className="text-[10px] text-text-muted mt-3">No spam. Unsubscribe anytime.</p>
    </motion.div>
  </section>
);

export default Newsletter;
