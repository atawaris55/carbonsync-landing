import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { faqs } from '../data/faqs';

const Faq = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  return (
    <section id="faq" className="bg-beige-soft py-[60px] px-[5%]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center max-w-[700px] mx-auto mb-8">
          <span className="block text-xs font-extrabold uppercase tracking-widest text-eco-green mb-4">FAQ</span>
          <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-text-dark">Common Questions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1200px] mx-auto">
          {faqs.map((faq, i) => {
            const isOpen = openFaqIndex === i;
            return (
              <motion.div
                key={i}
                className={`bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-black/5 transition-all cursor-pointer h-full ${
                  isOpen ? 'shadow-md border-eco-green/20' : ''
                }`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onMouseEnter={() => setOpenFaqIndex(i)}
                onMouseLeave={() => setOpenFaqIndex(null)}
                onClick={() => setOpenFaqIndex(isOpen ? null : i)}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 mt-0.5 text-eco-green bg-eco-green/10 p-1 rounded-full flex items-center justify-center">
                      <HelpCircle size={20} strokeWidth={2.5} />
                    </div>
                    <div className="font-heading font-bold text-sm md:text-base text-text-dark leading-relaxed">
                      {faq.q}
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-eco-green/10 flex items-center justify-center"
                  >
                    <ChevronDown size={20} color="#4caf50" />
                  </motion.div>
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: 'hidden' }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-sm text-text-muted leading-relaxed pt-4 pl-14">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
