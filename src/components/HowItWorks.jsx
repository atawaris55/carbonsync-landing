import { motion } from 'framer-motion';
import { Upload, LineChart, FileCheck } from 'lucide-react';

const steps = [
  { step: '01', icon: <Upload size={28} />, title: 'Upload Your Data',
    desc: 'Upload invoices, fuel records, and energy bills — or connect systems directly via API.' },
  { step: '02', icon: <LineChart size={28} />, title: 'Calculate Emissions',
    desc: 'Our AI converts your data into certified Scope 1, 2 & 3 emissions using approved factors.' },
  { step: '03', icon: <FileCheck size={28} />, title: 'Get Reports & Act',
    desc: 'Receive audit-ready reports and actionable AI recommendations to reduce carbon risk.' },
];

const HowItWorks = () => (
  <section id="how-it-works" className="bg-beige-soft py-[60px] px-[5%]">
    <div className="max-w-[1200px] mx-auto">
      <div className="text-center max-w-[700px] mx-auto mb-8">
        <span className="block text-xs font-extrabold uppercase tracking-widest text-eco-green mb-4">Simple Process</span>
        <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-text-dark leading-tight tracking-tight mb-5">
          How CarbonSync Works
        </h2>
        <p className="text-base text-text-muted leading-relaxed">From raw business data to measurable impact in three steps.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            className="bg-white border border-forest-mid/5 rounded-2xl p-6 text-center shadow-lg shadow-black/5 transition-all hover:-translate-y-1 hover:shadow-xl cursor-default"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            <div className="font-heading text-4xl font-extrabold text-eco-green/25 leading-none mb-1">{s.step}</div>
            <div className="text-eco-green mb-3">{s.icon}</div>
            <h3 className="font-heading text-base font-bold text-text-dark mb-2">{s.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
