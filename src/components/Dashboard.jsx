import { motion } from 'framer-motion';
import { ShieldCheck, TrendingDown, Leaf, BarChart3, Activity } from 'lucide-react';

const MetricCard = ({ icon, label, value, color }) => (
  <div className="bg-white rounded-xl border border-black/5 p-4 shadow-sm flex items-center gap-3">
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`} style={{ background: `${color}15` }}>
      <span style={{ color }}>{icon}</span>
    </div>
    <div className="min-w-0">
      <div className="text-xs font-medium text-text-muted truncate">{label}</div>
      <div className="text-lg font-extrabold text-text-dark leading-tight">{value}</div>
    </div>
  </div>
);

const Dashboard = () => (
  <section className="bg-white py-[60px] px-[5%]">
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div>
        <span className="block text-xs font-extrabold uppercase tracking-widest text-eco-green mb-3">Platform Preview</span>
        <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-text-dark leading-tight tracking-tight mb-4">
          Smart Monitoring & Automation
        </h2>
        <p className="text-base text-text-muted leading-relaxed mb-4">
          Experience the most advanced sustainability dashboard. Integrate operational data seamlessly and watch as AI translates it into actionable carbon metrics.
        </p>
        <ul className="flex flex-col gap-3 mt-6">
          {['Automated Data Ingestion', 'Predictive Emission Modeling', 'Scenario Analysis Tools', 'Custom Compliance Reports'].map((item) => (
            <li key={item} className="flex items-center gap-3 font-semibold text-text-dark text-sm">
              <div className="w-6 h-6 rounded-full bg-eco-green flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={14} color="#fff" />
              </div>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <motion.div
        className="relative"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="rounded-[20px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/5">
          {/* mockup browser bar */}
          <div className="bg-[#1a3a28] px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex-1 mx-3">
              <div className="bg-white/10 rounded-md px-3 py-1.5 text-xs text-white/50 text-center">app.carbonsync.io/dashboard</div>
            </div>
          </div>
          {/* mockup content */}
          <div className="bg-[#f8f9f5] p-5 flex flex-col gap-4">
            {/* header row */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-text-dark">Carbon Overview</div>
                <div className="text-[11px] text-text-muted">Last updated 2h ago</div>
              </div>
              <div className="flex items-center gap-1.5 bg-eco-green/10 rounded-full px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-eco-green animate-pulse" />
                <span className="text-[11px] font-bold text-eco-green">Live</span>
              </div>
            </div>
            {/* metric cards */}
            <div className="grid grid-cols-2 gap-3">
              <MetricCard icon={<TrendingDown size={18} />} label="Total Emissions" value="12.4k tCO₂e" color="#4caf50" />
              <MetricCard icon={<Leaf size={18} />} label="Offset This Year" value="3.2k tCO₂e" color="#00bcd4" />
              <MetricCard icon={<BarChart3 size={18} />} label="Scope 1 & 2" value="6.8k tCO₂e" color="#66bb6a" />
              <MetricCard icon={<Activity size={18} />} label="Reduction vs LY" value="18.3%" color="#4caf50" />
            </div>
            {/* mini chart */}
            <div className="bg-white rounded-xl border border-black/5 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-text-dark">Monthly Trend</span>
                <span className="text-[10px] text-eco-green font-bold">+8.2% efficiency</span>
              </div>
              <div className="flex items-end gap-1.5 h-[60px]">
                {[35, 50, 42, 65, 48, 55, 70, 62, 78, 68, 82, 75].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t relative group cursor-pointer">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#1a3a28] text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">{h}%</div>
                    <div className="w-full rounded-t transition-all hover:opacity-80" style={{ height: `${h}%`, background: i > 6 ? '#4caf50' : 'rgba(76,175,80,0.25)' }} />
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-1.5">
                {['J','F','M','A','M','J','J','A','S','O','N','D'].map((m, i) => (
                  <span key={i} className="text-[9px] font-medium text-text-muted">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* decorative glow */}
        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-eco-green/10 rounded-full blur-3xl -z-10" />
      </motion.div>
    </div>
  </section>
);

export default Dashboard;
