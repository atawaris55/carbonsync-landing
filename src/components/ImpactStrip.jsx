import { motion } from 'framer-motion';

const ImpactStrip = () => (
  <section className="bg-bg-tertiary py-12 px-6 md:px-8 border-t border-b border-slate-200">
    <div className="container-max grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 text-center gap-6 md:gap-0">
      {[
        { val: '50%', lbl: 'Faster ESG Reporting' },
        { val: '1000+', lbl: 'Curated ESG KPIs' },
        { val: 'Unlimited', lbl: 'Collaborator Access' },
      ].map((item, i) => (
        <motion.div
          key={item.lbl}
          className="flex flex-col gap-1.5 justify-center py-4 md:py-0 md:px-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
        >
          <span className="text-3xl md:text-4xl font-semibold text-primary-blue">{item.val}</span>
          <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">{item.lbl}</span>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ImpactStrip;
