import { motion } from 'framer-motion';

const About = () => (
  <motion.section
    id="about"
    className="bg-white py-[60px] px-[5%]"
    drag
    dragConstraints={false}
    whileDrag={{ scale: 1.02, zIndex: 50 }}
  >
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 max-md:gap-6 items-center">
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="block text-xs font-extrabold uppercase tracking-widest text-eco-green mb-3">
          Our Mission
        </span>
        <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-text-dark leading-tight tracking-tight mb-4">
          Transforming Sustainability into a Competitive Advantage
        </h2>
        <p className="text-base text-text-muted leading-relaxed mb-4">
          At CarbonSync, sustainability isn't a burden — it's an opportunity. Our platform simplifies the complex landscape of carbon accounting, enabling organizations to measure, report, and reduce their environmental footprint with unparalleled precision.
        </p>
        <p className="text-base text-text-muted leading-relaxed mb-3">
          Founded on principles of transparency and innovation, we empower businesses to turn ESG compliance into strategic value creation.
        </p>
        <div className="grid grid-cols-2 gap-6 mt-8">
          <div>
            <div className="font-heading text-[1.75rem] font-extrabold text-text-dark mb-1">100%</div>
            <div className="text-xs font-bold uppercase tracking-widest text-text-muted">Audit Ready</div>
          </div>
          <div>
            <div className="font-heading text-[1.75rem] font-extrabold text-text-dark mb-1">AI-Powered</div>
            <div className="text-xs font-bold uppercase tracking-widest text-text-muted">Reduction Insights</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-[-16px] bg-eco-green/10 rounded-[20px] -rotate-3" />
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
          alt="Sustainable Technology"
          className="relative w-full rounded-[20px] shadow-[0_30px_60px_rgba(0,0,0,0.12)] z-10"
        />
      </motion.div>
    </div>
  </motion.section>
);

export default About;
