import { motion } from 'framer-motion';
import { ShieldCheck, Zap, ArrowRight } from 'lucide-react';

const Ecosystem = () => (
  <section id="ecosystem" className="relative overflow-hidden py-[60px] px-[5%] text-white">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1920" alt="Dense Forest" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 to-forest-deep/75" />
    </div>
    <div className="max-w-[1200px] mx-auto relative z-10">
      <motion.div
        className="text-center max-w-[700px] mx-auto mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="block text-xs font-extrabold uppercase tracking-widest text-white/60 mb-4">The Ecosystem</span>
        <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-white leading-tight tracking-tight">
          An Integrated ESG & Sustainability Platform
        </h2>
        <p className="text-base text-white/70 leading-relaxed">
          A comprehensive suite of modules designed to handle every stage of your sustainability journey.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="font-heading text-base font-bold text-text-dark mb-6">CarbonSync Core Modules</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <ShieldCheck size={20} />, title: 'CarbonSync ESG',
                items: ['Unified ESG Data Hub', 'Multi-Framework Compliance (BRSR, CSRD, GRI)', 'Dynamic Materiality Assessment', 'Supplier Sustainability Scoring', 'Automated ESG Disclosure Generation', 'Enterprise Risk Intelligence'] },
              { icon: <Zap size={20} />, title: 'CarbonSync Net-Zero',
                items: ['Real-time GHGP Aligned Calculations', 'Emissions Hotspot Identification', 'AI-Driven Decarbonization Pathways', 'Simulation Sandbox for Net-Zero', 'Automated Scope 3 Mapping', 'Carbon Credit & Offset Integration'] },
            ].map((product) => (
              <div key={product.title} className="bg-white rounded-xl border border-black/5 overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="bg-[#f1f8e9] px-5 py-4 border-b border-black/5 flex items-center gap-3">
                  <span className="text-eco-green">{product.icon}</span>
                  <h3 className="font-heading text-base font-bold text-text-dark">{product.title}</h3>
                </div>
                <ul className="p-5 flex-1 flex flex-col gap-2.5">
                  {product.items.map((item) => (
                    <li key={item} className="text-sm text-text-muted flex items-center gap-2.5 before:content-['✓'] before:text-eco-green before:text-xs" dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </ul>
                <div className="px-5 py-3 border-t border-black/5">
                  <a href="#" className="text-sm font-bold text-eco-green no-underline flex items-center gap-1.5 transition-all hover:gap-2.5">
                    Learn more <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#f1f8e9] rounded-2xl p-6 shadow-sm">
            <div className="font-heading text-base font-bold text-text-dark mb-4">Add ons</div>
              <div className="bg-white rounded-xl p-5 shadow-sm mb-4">
              <h4 className="font-heading text-sm font-bold text-text-dark mb-3">Strategic Ecosystem</h4>
              <ul className="flex flex-col gap-2.5">
                {['IoT & Sensor Integration', 'Sustainability Advisory', 'Carbon Finance Networking', 'Third-Party Assurance Support'].map((item) => (
                  <li key={item} className="text-sm text-text-muted flex items-center gap-2.5 before:content-['✓'] before:text-eco-green before:text-xs">{item}</li>
                ))}
              </ul>
              <div className="mt-3">
                <a href="#" className="text-sm font-bold text-eco-green no-underline flex items-center gap-1.5 transition-all hover:gap-2.5">
                  Explore Partnerships <ArrowRight size={14} />
                </a>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <h4 className="font-heading text-sm font-bold text-text-dark mb-3">Bespoke Solutions</h4>
              <ul className="flex flex-col gap-2.5">
                {['Custom Metric Development', 'Dedicated On-Premise Support', 'Specialized Industry Modules', 'API & Legacy System Hooks'].map((item) => (
                  <li key={item} className="text-sm text-text-muted flex items-center gap-2.5 before:content-['✓'] before:text-eco-green before:text-xs">{item}</li>
                ))}
              </ul>
              <div className="mt-3">
                <a href="#" className="text-sm font-bold text-eco-green no-underline flex items-center gap-1.5 transition-all hover:gap-2.5">
                  Request Customization <ArrowRight size={14} />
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
