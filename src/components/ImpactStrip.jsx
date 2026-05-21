import { motion } from 'framer-motion';

const ImpactStrip = () => (
  <section className="bg-forest-mid py-[40px] px-[5%] border-t border-b border-white/10">
    <div className="max-w-[1200px] mx-auto flex justify-around items-center text-center flex-wrap gap-8">
      {[
        { val: '50%', lbl: 'Faster ESG Reporting' },
        { val: '1000+', lbl: 'Curated ESG KPIs' },
        { val: 'Unlimited', lbl: 'Collaborator Access' },
      ].map((item, i) => (
        <motion.div
          key={item.lbl}
          className="flex flex-col gap-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <span className="font-heading text-4xl font-extrabold text-eco-green">{item.val}</span>
          <span className="text-base font-semibold text-white/70 uppercase tracking-wide">{item.lbl}</span>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ImpactStrip;
