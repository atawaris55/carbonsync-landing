import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Shield, TrendingDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-white pt-24 pb-16">
      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 z-0 dot-grid opacity-30 pointer-events-none" />

      <div className="container-max w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Content */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start text-left"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-bg-secondary border border-slate-200 text-primary-green text-[10px] font-semibold uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-green animate-pulse" />
            Intelligence for a Greener Future
          </span>

          {/* Headline */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-text-primary leading-[1.15] tracking-tight mb-5">
            Powering a Greener Future with Intelligent Insights
          </h1>

          {/* Sub-headline */}
          <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-[580px] mb-8">
            AI-driven sustainability analytics and carbon accounting platform for the modern enterprise. From carbon measurement to net-zero — all in one platform.
          </p>

          {/* CTA Group */}
          <div className="flex flex-wrap gap-3 mb-10 w-full sm:w-auto">
            <button className="btn-primary text-xs px-6 py-3">
              Get Started <ArrowRight size={14} />
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="w-full border-t border-slate-100 pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { val: '500+', label: 'Enterprises' },
                { val: 'SOC 2', label: 'Certified' },
                { val: 'BRSR', label: 'Aligned' },
                { val: '50%', label: 'Faster Reporting' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col border-l border-slate-200 pl-3">
                  <span className="text-base font-semibold text-text-primary leading-tight">{item.val}</span>
                  <span className="text-[10px] text-text-muted uppercase tracking-wider mt-0.5">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Premium Structured Preview */}
        <motion.div 
          className="lg:col-span-5 hidden lg:block"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="bg-bg-secondary border border-slate-200 rounded-lg p-5 shadow-soft max-w-[420px] ml-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-4">
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">CarbonSync Console</span>
                <h4 className="text-xs font-semibold text-text-primary mt-0.5">Enterprise Emission Matrix</h4>
              </div>
              <span className="bg-primary-green/10 text-primary-green text-[9px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-primary-green" />
                Live API
              </span>
            </div>

            <div className="space-y-3">
              <div className="bg-white border border-slate-150 p-3 rounded flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded bg-bg-tertiary text-primary-blue flex items-center justify-center">
                    <TrendingDown size={14} />
                  </div>
                  <div>
                    <div className="text-[9px] text-text-muted uppercase tracking-wider">Total CO₂ footprint</div>
                    <div className="text-sm font-semibold text-text-primary">12,482.40 tCO₂e</div>
                  </div>
                </div>
                <span className="text-[10px] font-medium text-primary-green bg-primary-green/10 px-1.5 py-0.5 rounded">-18.3%</span>
              </div>

              <div className="bg-white border border-slate-150 p-3 rounded flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded bg-bg-tertiary text-primary-green flex items-center justify-center">
                    <Leaf size={14} />
                  </div>
                  <div>
                    <div className="text-[9px] text-text-muted uppercase tracking-wider">Verified Abatement</div>
                    <div className="text-sm font-semibold text-text-primary">3,240.10 tCO₂e</div>
                  </div>
                </div>
                <span className="text-[10px] font-medium text-text-muted bg-slate-100 px-1.5 py-0.5 rounded">Active</span>
              </div>

              <div className="bg-white border border-slate-150 p-3 rounded flex items-center gap-3">
                <div className="w-7 h-7 rounded bg-bg-tertiary text-text-muted flex items-center justify-center">
                  <Shield size={14} />
                </div>
                <div>
                  <div className="text-[9px] text-text-muted uppercase tracking-wider">Audit Readiness Score</div>
                  <div className="text-sm font-semibold text-text-primary">100% Audit-Grade</div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between text-[10px] text-text-muted">
              <span>CSRD & SEC Aligned</span>
              <span>Updated 2 minutes ago</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
