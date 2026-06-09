import { motion } from 'framer-motion';
import { ShieldCheck, Zap, ArrowRight } from 'lucide-react';

const Ecosystem = () => (
  <section id="ecosystem" className="relative overflow-hidden section-spacing px-6 md:px-8 bg-white">
    <div className="container-max relative z-10">
      <motion.div
        className="text-left mb-12 max-w-[700px]"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <span className="section-label">The Ecosystem</span>
        <h2 className="section-title">
          An Integrated ESG & Sustainability Platform
        </h2>
        <p className="text-sm text-text-secondary leading-relaxed">
          A comprehensive suite of modules designed to handle every stage of your sustainability journey.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2 bg-bg-secondary border border-slate-200 p-6 md:p-8 rounded-lg"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-sm font-semibold text-text-primary mb-6">CarbonSync Core Modules</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <ShieldCheck size={18} />, title: 'CarbonSync ESG',
                items: ['Unified ESG Data Hub', 'Multi-Framework Compliance (BRSR, CSRD, GRI)', 'Dynamic Materiality Assessment', 'Supplier Scoring', 'Automated ESG Disclosures', 'Enterprise Risk Intelligence'] },
              { icon: <Zap size={18} />, title: 'CarbonSync Net-Zero',
                items: ['Real-time GHGP Aligned Calculations', 'Emissions Hotspot Identification', 'AI-Driven Decarbonization Pathways', 'Simulation Sandbox for Net-Zero', 'Automated Scope 3 Mapping', 'Carbon Credit & Offset Integration'] },
            ].map((product) => (
              <div key={product.title} className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col transition-all hover:border-slate-300">
                <div className="bg-bg-tertiary px-4 py-3 border-b border-slate-200 flex items-center gap-2">
                  <span className="text-primary-green">{product.icon}</span>
                  <h3 className="text-xs font-semibold text-text-primary">{product.title}</h3>
                </div>
                <ul className="p-4 flex-1 flex flex-col gap-2">
                  {product.items.map((item) => (
                    <li key={item} className="text-xs text-text-secondary flex items-start gap-2">
                      <span className="text-primary-green font-bold text-xs select-none">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="px-4 py-3 border-t border-slate-100 bg-bg-secondary">
                  <a href="#" className="text-xs font-semibold text-primary-green no-underline flex items-center gap-1 transition-all hover:gap-1.5">
                    Learn more <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="bg-bg-secondary border border-slate-200 p-6 rounded-lg">
            <div className="text-sm font-semibold text-text-primary mb-5">Add-ons</div>
            <div className="bg-white rounded-lg border border-slate-200 p-4 mb-4">
              <h4 className="text-xs font-semibold text-text-primary mb-2">Strategic Ecosystem</h4>
              <ul className="flex flex-col gap-2 mb-3">
                {['IoT & Sensor Integration', 'Sustainability Advisory', 'Carbon Finance Networking', 'Third-Party Assurance Support'].map((item) => (
                  <li key={item} className="text-xs text-text-secondary flex items-start gap-2">
                    <span className="text-primary-green font-bold text-xs select-none">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div>
                <a href="#" className="text-xs font-semibold text-primary-green no-underline flex items-center gap-1 transition-all hover:gap-1.5">
                  Explore Partnerships <ArrowRight size={12} />
                </a>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <h4 className="text-xs font-semibold text-text-primary mb-2">Bespoke Solutions</h4>
              <ul className="flex flex-col gap-2 mb-3">
                {['Custom Metric Development', 'Dedicated On-Premise Support', 'Specialized Industry Modules', 'API & Legacy System Hooks'].map((item) => (
                  <li key={item} className="text-xs text-text-secondary flex items-start gap-2">
                    <span className="text-primary-green font-bold text-xs select-none">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div>
                <a href="#" className="text-xs font-semibold text-primary-green no-underline flex items-center gap-1 transition-all hover:gap-1.5">
                  Request Customization <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Ecosystem;
