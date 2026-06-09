import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { faqs } from '../data/faqs';

const Faq = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  return (
    <section id="faq" className="section-spacing bg-bg-secondary px-6 md:px-8">
      <div className="container-max">
        <div className="text-left mb-12 max-w-[700px]">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common Questions</h2>
          <p className="text-xs text-text-muted mt-1">Hover over a question to reveal the answer.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1200px]">
          {faqs.map((faq, i) => {
            const isOpen = openFaqIndex === i;
            return (
              <motion.div
                key={i}
                className={`bg-white border rounded-lg p-5 transition-colors duration-200 ${
                  isOpen ? 'border-slate-300' : 'border-slate-200'
                }`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onMouseEnter={() => setOpenFaqIndex(i)}
                onMouseLeave={() => setOpenFaqIndex(null)}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-3.5 items-start">
                    <div className={`flex-shrink-0 mt-0.5 p-1.5 rounded flex items-center justify-center border transition-colors duration-200 ${
                      isOpen
                        ? 'text-white bg-primary-green border-primary-green'
                        : 'text-primary-green bg-bg-secondary border-slate-200'
                    }`}>
                      <HelpCircle size={15} strokeWidth={2} />
                    </div>
                    <div className="text-xs md:text-sm font-semibold text-text-primary leading-relaxed">
                      {faq.q}
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 w-6 h-6 rounded bg-bg-secondary border border-slate-200 flex items-center justify-center"
                  >
                    <ChevronDown size={14} className="text-text-muted" />
                  </motion.div>
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: 'hidden' }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="text-xs text-text-secondary leading-relaxed pt-3 pl-9 border-t border-slate-100 mt-3">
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
