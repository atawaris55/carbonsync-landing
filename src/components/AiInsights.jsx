const aiFrames = [
  { label: 'Scope 1 Forecast', color: '#2563EB' },
  { label: 'Emission Hotspot', color: '#10B981' },
  { label: 'Net-Zero Pathway', color: '#2563EB' },
  { label: 'Risk Analysis', color: '#10B981' },
  { label: 'Carbon Budget', color: '#2563EB' },
  { label: 'AI Reduction Plan', color: '#10B981' },
];

const AiInsights = () => (
  <section className="relative overflow-hidden py-[50px] bg-bg-secondary border-t border-b border-black/[0.06]">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=1920" alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/95 to-bg-secondary/90" />
    </div>
    <div className="relative z-10">
      <div className="mb-10 px-[5%] text-center">
        <span className="section-label justify-center">AI Insights</span>
        <h2 className="section-title">Predictive Net-Zero Intelligence</h2>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-[2] w-[120px] bg-gradient-to-r from-bg-secondary to-transparent max-md:w-10" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-[2] w-[120px] bg-gradient-to-l from-bg-secondary to-transparent max-md:w-10" />
        <div className="flex w-max animate-marquee-reverse">
          {[...Array(2)].map((_, setIdx) => (
            <div className="flex flex-shrink-0 gap-9 pr-9" key={setIdx} aria-hidden={setIdx === 1}>
              {aiFrames.map((frame, i) => (
                <div key={`${setIdx}-${i}`}
                  className="flex h-[180px] w-[260px] cursor-default flex-col items-center justify-center gap-4 rounded-2xl border border-black/[0.06] bg-white/85 backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white hover:shadow-md max-md:h-[140px] max-md:w-[200px]"
                  style={{ borderColor: `${frame.color}30` }}
                >
                  <div className="h-3 w-3 rounded-full shadow-[0_0_10px_currentColor]" style={{ background: frame.color, color: frame.color }} />
                  <div className="flex w-3/5 flex-col items-center gap-2">
                    <div className="h-1 rounded" style={{ width: '60%', background: `${frame.color}50` }} />
                    <div className="h-1 rounded bg-black/10" style={{ width: '85%' }} />
                    <div className="h-1 rounded bg-black/10" style={{ width: '45%' }} />
                  </div>
                  <span className="mt-2 text-sm font-medium text-text-primary">{frame.label}</span>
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
