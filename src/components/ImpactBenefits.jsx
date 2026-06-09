import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ShieldCheck, Award, Activity, ChevronRight, TrendingDown, FileCheck, Globe, BarChart3 } from 'lucide-react';

const benefits = [
  {
    title: 'Cost Efficiency',
    icon: <Zap size={20} />,
    stat: '38%',
    statLabel: 'Avg cost savings',
    desc: 'Reduce operational costs through optimized resource management and intelligent energy allocation.',
    points: [
      { icon: <TrendingDown size={13} />, text: 'Automated utility cost tracking across facilities' },
      { icon: <BarChart3 size={13} />, text: 'AI-driven energy optimization recommendations' },
      { icon: <Globe size={13} />, text: 'Cross-site benchmarking for waste reduction' },
    ],
  },
  {
    title: 'Regulatory Readiness',
    icon: <ShieldCheck size={20} />,
    stat: '100%',
    statLabel: 'Audit pass rate',
    desc: 'Stay ahead of global ESG mandates with auto-generated disclosures aligned to every major framework.',
    points: [
      { icon: <FileCheck size={13} />, text: 'BRSR, CSRD, GRI & SEC climate rule aligned' },
      { icon: <ShieldCheck size={13} />, text: 'Real-time compliance gap alerts' },
      { icon: <Globe size={13} />, text: 'Multi-jurisdiction regulatory mapping' },
    ],
  },
  {
    title: 'Brand Reputation',
    icon: <Award size={20} />,
    stat: '2.4×',
    statLabel: 'Stakeholder trust lift',
    desc: 'Build credibility with transparent, verified, and third-party auditable climate action reports.',
    points: [
      { icon: <Award size={13} />, text: 'Blockchain-anchored verification trails' },
      { icon: <Globe size={13} />, text: 'Public ESG scorecard for investors & customers' },
      { icon: <FileCheck size={13} />, text: 'CDP & SBTi submission-ready data packs' },
    ],
  },
  {
    title: 'Operational Agility',
    icon: <Activity size={20} />,
    stat: '50%',
    statLabel: 'Faster decisions',
    desc: 'Make data-driven sustainability decisions faster with real-time dashboards and predictive insights.',
    points: [
      { icon: <BarChart3 size={13} />, text: 'Live emission dashboards with drill-down views' },
      { icon: <TrendingDown size={13} />, text: 'Predictive modeling for scenario planning' },
      { icon: <Activity size={13} />, text: 'Automated anomaly detection across scopes' },
    ],
  },
];

const ImpactBenefits = () => {
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="section-spacing bg-white px-6 md:px-8">
      <div className="container-max">
        <motion.div
          className="text-left max-w-[700px] mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-label">Value Delivered</span>
          <h2 className="section-title">
            Impact & Benefits
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Transforming sustainability into a measurable competitive advantage — backed by real metrics.
          </p>
        </motion.div>

        {/* Bento grid: 2 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((b, i) => {
            const isExpanded = expanded === i;
            return (
              <motion.div
                key={b.title}
                className={`relative border rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                  isExpanded
                    ? 'bg-[#0F2921] border-[#0F2921] shadow-lg'
                    : 'bg-bg-secondary border-slate-200 hover:border-slate-300'
                }`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => setExpanded(isExpanded ? null : i)}
                layout
              >
                {/* Top row: icon + title + stat */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      isExpanded
                        ? 'bg-white/10 text-emerald-400'
                        : 'bg-white border border-slate-200 text-primary-green'
                    }`}>
                      {b.icon}
                    </div>
                    <div>
                      <h3 className={`text-sm font-semibold transition-colors duration-300 ${
                        isExpanded ? 'text-white' : 'text-text-primary'
                      }`}>
                        {b.title}
                      </h3>
                      <span className={`text-[10px] font-medium transition-colors duration-300 ${
                        isExpanded ? 'text-white/50' : 'text-text-muted'
                      }`}>
                        {b.statLabel}
                      </span>
                    </div>
                  </div>

                  {/* Big stat */}
                  <div className={`text-right transition-colors duration-300 ${
                    isExpanded ? 'text-emerald-400' : 'text-primary-green'
                  }`}>
                    <div className="text-2xl font-bold leading-none">{b.stat}</div>
                  </div>
                </div>

                {/* Description */}
                <p className={`text-xs leading-relaxed mb-3 transition-colors duration-300 ${
                  isExpanded ? 'text-white/70' : 'text-text-secondary'
                }`}>
                  {b.desc}
                </p>

                {/* Expandable detail points */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="pt-3 mt-3 border-t border-white/10 flex flex-col gap-2.5">
                        {b.points.map((p, pi) => (
                          <motion.div
                            key={pi}
                            className="flex items-center gap-2.5"
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, delay: pi * 0.07 }}
                          >
                            <div className="w-5 h-5 rounded bg-white/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
                              {p.icon}
                            </div>
                            <span className="text-[11px] text-white/80 leading-snug">{p.text}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expand hint */}
                <div className={`flex items-center gap-1 mt-3 transition-colors duration-300 ${
                  isExpanded ? 'text-emerald-400/60' : 'text-text-muted'
                }`}>
                  <span className="text-[10px] font-medium">
                    {isExpanded ? 'Click to collapse' : 'Click to explore'}
                  </span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight size={11} />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ImpactBenefits;
