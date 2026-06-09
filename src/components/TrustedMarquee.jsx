import { Award, ShieldCheck, FileCheck, CheckCircle, Globe2, Users, Layers, Database } from 'lucide-react';

const badges = [
  { icon: <Award size={20} />, label: 'SOC 2 Certified' },
  { icon: <ShieldCheck size={20} />, label: 'GDPR Compliant' },
  { icon: <FileCheck size={20} />, label: 'BRSR Aligned' },
  { icon: <CheckCircle size={20} />, label: 'CSRD Ready' },
  { icon: <Globe2 size={20} />, label: 'GHG Protocol' },
  { icon: <Users size={20} />, label: '500+ Enterprises' },
  { icon: <Layers size={20} />, label: 'ISO 14001' },
  { icon: <Database size={20} />, label: 'ISSB Standards' },
  { icon: <ShieldCheck size={20} />, label: 'SEC Climate' },
  { icon: <Award size={20} />, label: 'SBTi Verified' },
];

const TrustedMarquee = () => (
  <section className="overflow-hidden bg-white py-10">
    <div className="container-max mb-6 text-center">
      <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
        Trusted & Certified
      </span>
    </div>
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-[2] w-[120px] bg-gradient-to-r from-white to-transparent max-md:w-10" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-[2] w-[120px] bg-gradient-to-l from-white to-transparent max-md:w-10" />
      <div className="flex w-max animate-marquee-scroll">
        {[...Array(2)].map((_, setIdx) => (
          <div className="flex flex-shrink-0 gap-4 pr-4 max-md:gap-3 max-md:pr-3" key={setIdx} aria-hidden={setIdx === 1}>
            {badges.map((b, i) => (
              <div key={`${setIdx}-${i}`}
                   className="flex cursor-default items-center gap-2 rounded border border-slate-200 bg-bg-secondary px-4 py-2 whitespace-nowrap transition-all duration-200 hover:border-slate-300 hover:bg-bg-tertiary">
                <span className="flex text-primary-green opacity-85">{b.icon}</span>
                <span className="text-xs font-medium text-text-secondary">{b.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustedMarquee;
