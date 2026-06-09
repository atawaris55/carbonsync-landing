import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  { title: 'Automated Data Ingestion', desc: 'Connect ERP, IoT, and utility feeds — zero manual entry.' },
  { title: 'Predictive Emission Modeling', desc: 'AI forecasts your carbon trajectory before it happens.' },
  { title: 'Scenario Analysis Tools', desc: 'Simulate reduction strategies and compare outcomes.' },
  { title: 'Custom Compliance Reports', desc: 'One-click BRSR, CSRD, and GRI-ready disclosures.' },
];

const Dashboard = () => {
  return (
    <section className="bg-bg-primary py-24 px-6 md:px-8 relative overflow-hidden border-t border-slate-100">
      <div className="container-max mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Text & Features */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-label">Platform Preview</span>
              <h2 className="section-title mb-5">
                Smart Monitoring &<br />Automation
              </h2>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed mb-8 max-w-[450px]">
                Experience the most advanced sustainability dashboard. Integrate operational data seamlessly and watch as AI translates it into actionable carbon metrics.
              </p>
            </motion.div>

            {/* Unique Minimalist Feature List */}
            <motion.div
              className="flex flex-col gap-4"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {features.map((f, i) => (
                <div 
                  key={i} 
                  className="flex gap-4 p-4 border border-slate-200 rounded-lg bg-bg-secondary hover:bg-bg-tertiary transition-colors duration-200"
                >
                  <div className="text-primary-green mt-0.5">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-text-primary mb-1">{f.title}</h3>
                    <p className="text-[10px] text-text-muted leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Premium Mockup Image */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            {/* Background grid texture using pure CSS lines in light slate */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,41,33,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,41,33,0.015)_1px,transparent_1px)] bg-[size:24px_24px] rounded-2xl -z-10" />
            
            <motion.div
              className="w-full max-w-[580px]"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <img 
                src="/dashboard_mockup.jpg" 
                alt="CarbonSync Dashboard Preview" 
                className="w-full h-auto object-contain rounded-xl shadow-soft border border-slate-200/60"
              />
            </motion.div>
          </div>

        </div>

        {/* Section divider link */}
        <motion.div
          className="mt-12 flex items-center gap-4 border-t border-slate-200 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <a href="#analytics" className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors group no-underline">
            Explore live analytics
            <ArrowRight size={13} className="text-primary-green transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Dashboard;
