import { motion } from 'framer-motion';

const pillars = [
  {
    title: 'Quantify Footprint',
    desc: 'Automate the ingestion of raw operational data to precisely map your <span class="text-eco-green font-semibold">full organizational emissions</span>. Our engine instantly categorizes activities across Scopes 1, 2, and 3 with audit-grade accuracy.',
  },
  {
    title: 'Streamline Compliance',
    desc: 'Generate dynamic, <span class="text-eco-green font-semibold">board-ready disclosures</span> in minutes. CarbonSync instantly aligns your raw metrics with evolving global mandates like CSRD and ISSB, ensuring you stay ahead of regulatory curves.',
  },
  {
    title: 'Uncover Intelligence',
    desc: 'Move beyond static numbers with <span class="text-eco-green font-semibold">predictive carbon analytics</span>. Identify underlying inefficiencies in your supply chain and forecast the financial impact of your environmental risks in real-time.',
  },
  {
    title: 'Drive Net-Zero',
    desc: 'Transition from measurement to meaningful action. Deploy targeted <span class="text-eco-green font-semibold">carbon reduction initiatives</span> and model abatement scenarios to reach your climate goals faster and more cost-effectively.',
  },
];

const CorePillars = () => (
  <section id="benefits" className="relative overflow-hidden py-[60px] px-[5%] text-white">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1920" alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 to-forest-deep/75" />
    </div>
    <div className="max-w-[1200px] mx-auto relative z-10">
      <div className="text-center max-w-[700px] mx-auto mb-8">
        <span className="block text-xs font-extrabold uppercase tracking-widest text-white/60 mb-4">Core Pillars</span>
        <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-white leading-tight tracking-tight">
          A Complete Operating System for Sustainability
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <h3 className="font-heading text-[1.2rem] font-bold text-white mb-2">{p.title}</h3>
            <p className="text-sm text-white/70 leading-relaxed" dangerouslySetInnerHTML={{ __html: p.desc }} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CorePillars;
