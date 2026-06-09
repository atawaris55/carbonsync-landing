import { motion } from 'framer-motion';

const pillars = [
  {
    title: 'Quantify Footprint',
    desc: 'Automate the ingestion of raw operational data to precisely map your <span class="text-primary-blue font-semibold">full organizational emissions</span>. Our engine instantly categorizes activities across Scopes 1, 2, and 3 with audit-grade accuracy.',
  },
  {
    title: 'Streamline Compliance',
    desc: 'Generate dynamic, <span class="text-primary-blue font-semibold">board-ready disclosures</span> in minutes. CarbonSync instantly aligns your raw metrics with evolving global mandates like CSRD and ISSB, ensuring you stay ahead of regulatory curves.',
  },
  {
    title: 'Uncover Intelligence',
    desc: 'Move beyond static numbers with <span class="text-primary-blue font-semibold">predictive carbon analytics</span>. Identify underlying inefficiencies in your supply chain and forecast the financial impact of your environmental risks in real-time.',
  },
  {
    title: 'Drive Net-Zero',
    desc: 'Transition from measurement to meaningful action. Deploy targeted <span class="text-primary-blue font-semibold">carbon reduction initiatives</span> and model abatement scenarios to reach your climate goals faster and more cost-effectively.',
  },
];

const CorePillars = () => (
  <section id="benefits" className="relative overflow-hidden section-spacing px-6 md:px-8 bg-bg-secondary">
    <div className="container-max relative z-10">
      <div className="text-left max-w-[700px] mb-12">
        <span className="section-label">Core Pillars</span>
        <h2 className="section-title">
          A Complete Operating System for Sustainability
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            className="bg-white border border-slate-200 p-6 rounded-lg relative group transition-all hover:border-slate-350"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <div className="absolute top-0 left-0 w-1 h-full rounded-l bg-primary-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <h3 className="text-sm font-semibold text-text-primary mb-2.5">{p.title}</h3>
            <p className="text-xs text-text-secondary leading-relaxed" dangerouslySetInnerHTML={{ __html: p.desc }} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CorePillars;
