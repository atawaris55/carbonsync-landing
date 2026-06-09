import { useState } from 'react';
import { motion } from 'framer-motion';
import { chartData } from '../data/chartData';

const Analytics = () => {
  const [selectedYear, setSelectedYear] = useState(2025);
  const [selectedMonth, setSelectedMonth] = useState(null);

  return (
    <section id="analytics" className="section-spacing bg-bg-secondary px-6 md:px-8">
      <div className="container-max">
        <motion.div
          className="text-left mb-12 max-w-[700px]"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-label">Live Analytics</span>
          <h2 className="section-title">
            Emissions Intelligence at a Glance
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary">
            Real-time carbon data visualised for faster, smarter decisions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {/* Bar + Donut Card */}
          <motion.div
            className="bg-white border border-slate-200 p-6 md:p-8 rounded-lg"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <div className="mb-6 flex flex-col items-start gap-3 md:flex-row md:justify-between">
              <div>
                <div className="text-sm font-semibold text-text-primary mb-1">
                  Monthly CO₂ Emissions & Scope Breakdown
                </div>
                <div className="text-[10px] font-medium text-text-muted">
                  {selectedMonth !== null
                    ? `${chartData[selectedYear].months[selectedMonth].m} ${selectedYear} · Click a bar to change month`
                    : `Full year ${selectedYear} · Click a bar to see Scope Breakdown`}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded bg-primary-green/10 px-2.5 py-1 text-xs font-semibold text-primary-green">
                  {chartData[selectedYear].trend}
                </span>
                <div className="flex gap-1 rounded border border-slate-200 bg-bg-secondary p-1">
                  {[2023, 2024, 2025].map((y) => (
                    <button
                      key={y}
                      className={`cursor-pointer rounded border-none px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
                        selectedYear === y
                          ? 'bg-[#0F2921] text-white shadow-sm'
                          : 'bg-transparent text-text-muted hover:text-text-primary'
                      }`}
                      onClick={() => { setSelectedYear(y); setSelectedMonth(null); }}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-8 md:flex-row max-md:gap-6">
              {/* Bar Chart */}
              <div className="flex h-[200px] w-full flex-1 items-end gap-2">
                {chartData[selectedYear].months.map((d, i) => {
                  const maxVal = Math.max(...chartData[selectedYear].months.map((m) => m.val));
                  const heightPct = Math.round((d.val / maxVal) * 100);
                  const isSelected = selectedMonth === i;
                  return (
                    <div
                      key={i}
                      className="relative flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1.5"
                      onClick={() => setSelectedMonth(isSelected ? null : i)}
                    >
                      <div className="text-[9px] font-bold text-text-muted">{d.val}k</div>
                      <motion.div
                        className="min-h-[4px] w-full rounded-t"
                        animate={{ height: `${heightPct}%` }}
                        transition={{ duration: 0.4 }}
                        style={{
                          background: isSelected
                            ? '#2E7D5C'
                            : selectedMonth === null
                              ? 'rgba(46, 125, 92, 0.25)'
                              : 'rgba(46, 125, 92, 0.08)',
                        }}
                      />
                      <div className="text-[10px] font-medium text-text-muted"
                           style={{ fontWeight: isSelected ? 600 : 400, color: isSelected ? '#2E7D5C' : undefined }}>
                        {d.m}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-slate-200 md:h-[140px] md:w-px max-md:w-full max-md:h-px" />

              {/* Donut */}
              {(() => {
                const scope = selectedMonth !== null
                  ? chartData[selectedYear].months[selectedMonth]
                  : {
                      s1: Math.round(chartData[selectedYear].months.reduce((a, m) => a + m.s1, 0) / 12),
                      s2: Math.round(chartData[selectedYear].months.reduce((a, m) => a + m.s2, 0) / 12),
                      s3: Math.round(chartData[selectedYear].months.reduce((a, m) => a + m.s3, 0) / 12),
                    };
                const circ = 2 * Math.PI * 48;
                const s1dash = (scope.s1 / 100) * circ;
                const s2dash = (scope.s2 / 100) * circ;
                const s3dash = (scope.s3 / 100) * circ;
                const s2offset = -s1dash;
                const s3offset = -(s1dash + s2dash);
                return (
                  <div className="flex w-full items-center justify-center gap-6 md:w-auto">
                    <div className="relative">
                      <svg viewBox="0 0 120 120" className="w-[120px] flex-shrink-0 -rotate-90">
                        <circle cx="60" cy="60" r="48" fill="none" stroke="#F1F5F9" strokeWidth="12" />
                        <circle cx="60" cy="60" r="48" fill="none" stroke="#0F2921"
                          strokeWidth={12}
                          strokeDasharray={`${s1dash} ${circ - s1dash}`} strokeDashoffset="0" />
                        <circle cx="60" cy="60" r="48" fill="none" stroke="#2E7D5C"
                          strokeWidth={12}
                          strokeDasharray={`${s2dash} ${circ - s2dash}`} strokeDashoffset={s2offset} />
                        <circle cx="60" cy="60" r="48" fill="none" stroke="#94A3B8"
                          strokeWidth={12}
                          strokeDasharray={`${s3dash} ${circ - s3dash}`} strokeDashoffset={s3offset} />
                      </svg>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      <div className="text-xs font-semibold text-text-primary mb-1">
                        {selectedMonth !== null ? `${chartData[selectedYear].months[selectedMonth].m} Breakdown` : `Avg ${selectedYear}`}
                      </div>
                      {[
                        { label: 'Scope 1', pct: scope.s1, color: '#0F2921' },
                        { label: 'Scope 2', pct: scope.s2, color: '#2E7D5C' },
                        { label: 'Scope 3', pct: scope.s3, color: '#94A3B8' },
                      ].map((item) => (
                        <div key={item.label}
                          className="flex items-center gap-2 text-[11px] font-medium text-text-secondary"
                        >
                          <span className="h-2.5 w-2.5 flex-shrink-0 rounded-sm" style={{ background: item.color }} />
                          {item.label} — {item.pct}%
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </motion.div>

          {/* Net-Zero Progress Tracker */}
          <motion.div
            className="bg-white border border-slate-200 p-6 md:p-8 rounded-lg"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="mb-6 flex flex-col items-start gap-3 md:flex-row md:justify-between">
              <div>
                <div className="text-sm font-semibold text-text-primary mb-1">Net-Zero Progress Tracker</div>
                <div className="text-[10px] font-medium text-text-muted">Emission intensity (tCO₂e) vs. reduction target</div>
              </div>
              <span className="rounded bg-primary-green/10 px-2.5 py-1 text-xs font-semibold text-primary-green flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-green inline-block animate-pulse" />
                On Track
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="relative">
                <svg viewBox="0 0 600 180" className="w-full h-[180px] overflow-visible">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2E7D5C" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#2E7D5C" stopOpacity="0.00" />
                    </linearGradient>
                  </defs>

                  {/* y-axis labels */}
                  <text x="-8" y="22" fill="#94A3B8" textAnchor="end" fontSize="10">16</text>
                  <text x="-8" y="62" fill="#94A3B8" textAnchor="end" fontSize="10">12</text>
                  <text x="-8" y="102" fill="#94A3B8" textAnchor="end" fontSize="10">8</text>
                  <text x="-8" y="142" fill="#94A3B8" textAnchor="end" fontSize="10">4</text>
                  <text x="-8" y="180" fill="#94A3B8" textAnchor="end" fontSize="10">0</text>

                  {/* grid lines */}
                  {[20, 60, 100, 140, 178].map((y) => (
                    <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#F1F5F9" strokeWidth="1" />
                  ))}

                  {/* target trajectory (dashed) */}
                  <polyline points="0,20 150,52 300,84 450,116 600,148"
                    fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5,4" />

                  {/* area fill */}
                  <polygon points="0,40 150,60 300,85 450,95 600,120 600,178 0,178"
                    fill="url(#areaGrad)" />

                  {/* actual line */}
                  <motion.polyline
                    points="0,40 150,60 300,85 450,95 600,120"
                    fill="none" stroke="#2E7D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeInOut' }}
                  />

                  {/* data points */}
                  {[
                    { x: 0, y: 40, year: '2022', val: '12.4' },
                    { x: 150, y: 60, year: '2023', val: '10.8' },
                    { x: 300, y: 85, year: '2024', val: '8.5' },
                    { x: 450, y: 95, year: 'Q1 25', val: '7.2' },
                    { x: 600, y: 120, year: 'Q2 25', val: '4.2' },
                  ].map((d, i) => (
                    <g key={i} className="group">
                      <circle cx={d.x} cy={d.y} r="14" fill="transparent" className="cursor-pointer" />
                      <motion.circle cx={d.x} cy={d.y} r="3.5" fill="#FFFFFF" stroke="#2E7D5C" strokeWidth="2"
                        initial={{ r: 0 }} whileInView={{ r: 3.5 }}
                        viewport={{ once: true }} transition={{ delay: 1.2 + i * 0.08 }}
                        className="cursor-pointer" />
                      <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
                        <rect x={d.x - 24} y={d.y - 34} width="48" height="22" rx="4" fill="#0F172A" />
                        <text x={d.x} y={d.y - 20} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">{d.val}</text>
                      </g>
                    </g>
                  ))}
                </svg>
              </div>

              {/* x-axis labels */}
              <div className="flex justify-between px-0 mt-1">
                {['2022', '2023', '2024', 'Q1 25', 'Q2 25'].map((l) => (
                  <span key={l} className="text-[10px] font-medium text-text-muted">{l}</span>
                ))}
              </div>

              {/* legend */}
              <div className="flex items-center gap-5 text-[11px] text-text-secondary pt-3 border-t border-slate-100 mt-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-4 h-0.5 bg-primary-green inline-block" />
                  Actual Intensity
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-4 h-0.5 inline-block border-t border-dashed border-text-muted" />
                  Target Trajectory
                </span>
                <span className="flex items-center gap-1 ml-auto font-medium text-text-primary">
                  ↓ 62% reduction
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
