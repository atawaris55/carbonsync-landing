import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Award, Activity } from 'lucide-react';

const benefits = [
  { title: 'Cost Efficiency', icon: <Zap size={32} />, desc: 'Reduce operational costs through optimized resource management.' },
  { title: 'Regulatory Readiness', icon: <ShieldCheck size={32} />, desc: 'Stay ahead of global ESG mandates effortlessly.' },
  { title: 'Brand Reputation', icon: <Award size={32} />, desc: 'Build trust with transparent, verifiable climate action.' },
  { title: 'Operational Agility', icon: <Activity size={32} />, desc: 'Make data-driven decisions faster.' },
];

const ImpactBenefits = () => (
  <section className="bg-beige-soft py-[60px] px-[5%]">
    <div className="max-w-[1200px] mx-auto">
      <motion.div
        className="text-center max-w-[700px] mx-auto mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="block text-xs font-extrabold uppercase tracking-widest text-eco-green mb-4">Value Delivered</span>
        <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-text-dark leading-tight tracking-tight mb-5">
          Impact & Benefits
        </h2>
        <p className="text-base text-text-muted leading-relaxed">
          Transforming sustainability into a measurable competitive advantage.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            className="bg-white rounded-2xl border border-forest-mid/5 shadow-sm p-5 h-full flex flex-col items-center text-center cursor-pointer transition-all"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(76, 175, 80, 0.15)' }}
          >
            <div className="w-12 h-12 rounded-full bg-eco-green/10 text-eco-green flex items-center justify-center mb-3">
              {b.icon}
            </div>
            <h3 className="font-heading text-[1.1rem] font-bold text-text-dark mb-1">{b.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed m-0">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactBenefits;
