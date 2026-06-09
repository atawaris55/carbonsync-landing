import { motion } from 'framer-motion';
import { Play, Tv } from 'lucide-react';

const About = () => (
  <section
    id="about"
    className="section-spacing bg-bg-secondary px-6 md:px-8 relative overflow-hidden"
  >
    <div className="container-max grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">Our Mission</span>
        <h2 className="section-title">
          Transforming Sustainability into a Competitive Advantage
        </h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-4">
          At CarbonSync, sustainability isn't a burden — it's an opportunity. Our platform simplifies the complex landscape of carbon accounting, enabling organizations to measure, report, and reduce their environmental footprint with unparalleled precision.
        </p>
        <p className="text-sm text-text-secondary leading-relaxed mb-8">
          Founded on principles of transparency and innovation, we empower businesses to turn ESG compliance into strategic value creation.
        </p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 p-4 rounded-lg">
            <div className="text-xl font-bold text-primary-green mb-0.5">100%</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">Audit Ready</div>
          </div>
          <div className="bg-white border border-slate-200 p-4 rounded-lg">
            <div className="text-xl font-bold text-primary-green mb-0.5">AI-Powered</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">Reduction Insights</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="relative flex flex-col gap-4"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative border border-slate-200 p-2 bg-white rounded-lg shadow-soft">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
            alt="Sustainable Technology"
            className="w-full rounded-md object-cover"
          />
        </div>

        {/* ── News Feature Card ── */}
        <a
          href="https://youtu.be/ZyGjc9gFT4w?si=YPELIhk40MK92mvP"
          target="_blank"
          rel="noopener noreferrer"
          className="group no-underline block"
        >
          <div className="bg-[#0F2921] rounded-lg p-4 flex items-center gap-4 transition-all duration-300 hover:bg-[#1C4438]">
            {/* Thumbnail with play overlay */}
            <div className="relative flex-shrink-0 w-[100px] h-[60px] rounded overflow-hidden">
              <img
                src="https://img.youtube.com/vi/ZyGjc9gFT4w/mqdefault.jpg"
                alt="CarbonSync News Feature"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Play size={14} className="text-[#0F2921] ml-0.5" fill="#0F2921" />
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <Tv size={12} className="text-primary-green flex-shrink-0" />
                <span className="text-[9px] font-bold uppercase tracking-wider text-primary-green">As Seen on TV</span>
              </div>
              <div className="text-xs font-semibold text-white leading-snug mb-0.5">
                CarbonSync featured on National News
              </div>
              <div className="text-[10px] text-slate-400 group-hover:text-slate-300 transition-colors flex items-center gap-1">
                Watch the full coverage
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </div>
            </div>
          </div>
        </a>
      </motion.div>
    </div>
  </section>
);

export default About;
