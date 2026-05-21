const aiFrames = [
  { label: 'Scope 1 Forecast', color: '#4caf50' },
  { label: 'Emission Hotspot', color: '#00bcd4' },
  { label: 'Net-Zero Pathway', color: '#66bb6a' },
  { label: 'Risk Analysis', color: '#26a69a' },
  { label: 'Carbon Budget', color: '#4caf50' },
  { label: 'AI Reduction Plan', color: '#00bcd4' },
];

const AiInsights = () => (
  <section className="relative overflow-hidden py-[50px] text-white">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=1920" alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 to-forest-deep/75" />
    </div>
    <div className="relative z-10">
      <div className="mb-10 px-[5%] text-center">
        <span className="mb-4 block text-xs font-extrabold uppercase tracking-widest text-white/60">AI Insights</span>
        <h2 className="font-heading text-[1.6rem] font-extrabold text-white">Predictive Net-Zero Intelligence</h2>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-[2] w-[120px] bg-gradient-to-r from-[rgba(10,31,20,0.95)] to-transparent max-md:w-10" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-[2] w-[120px] bg-gradient-to-l from-[rgba(10,31,20,0.95)] to-transparent max-md:w-10" />
        <div className="flex w-max animate-marquee-reverse">
          {[...Array(2)].map((_, setIdx) => (
            <div className="flex flex-shrink-0 gap-9 pr-9" key={setIdx} aria-hidden={setIdx === 1}>
              {aiFrames.map((frame, i) => (
                <div key={`${setIdx}-${i}`}
                  className="flex h-[180px] w-[260px] cursor-default flex-col items-center justify-center gap-4 rounded-2xl border bg-white/5 backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/10 hover:shadow-lg max-md:h-[140px] max-md:w-[200px]"
                  style={{ borderColor: `${frame.color}40` }}
                >
                  <div className="h-3 w-3 rounded-full shadow-[0_0_10px_currentColor]" style={{ background: frame.color, color: frame.color }} />
                  <div className="flex w-3/5 flex-col items-center gap-2">
                    <div className="h-1 rounded" style={{ width: '60%', background: `${frame.color}60` }} />
                    <div className="h-1 rounded bg-white/20" style={{ width: '85%' }} />
                    <div className="h-1 rounded bg-white/20" style={{ width: '45%' }} />
                  </div>
                  <span className="mt-2 text-sm font-medium text-white/80">{frame.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AiInsights;
