import { Award, ShieldCheck, FileCheck, CheckCircle, Globe2, Users, Layers, Database } from 'lucide-react';

const badges = [
  { icon: <Award size={22} />, label: 'SOC 2 Certified' },
  { icon: <ShieldCheck size={22} />, label: 'GDPR Compliant' },
  { icon: <FileCheck size={22} />, label: 'BRSR Aligned' },
  { icon: <CheckCircle size={22} />, label: 'CSRD Ready' },
  { icon: <Globe2 size={22} />, label: 'GHG Protocol' },
  { icon: <Users size={22} />, label: '500+ Enterprises' },
  { icon: <Layers size={22} />, label: 'ISO 14001' },
  { icon: <Database size={22} />, label: 'ISSB Standards' },
  { icon: <ShieldCheck size={22} />, label: 'SEC Climate' },
  { icon: <Award size={22} />, label: 'SBTi Verified' },
];

const TrustedMarquee = () => (
  <section className="overflow-hidden bg-white py-[40px]">
    <div className="mx-auto mb-4 max-w-[1200px] px-[5%] text-center">
      <span className="mb-2 block text-xs font-extrabold uppercase tracking-widest text-eco-green">
        Trusted & Certified
      </span>
      <h2 className="font-heading text-[1.3rem] font-extrabold text-text-dark">CarbonSync is trusted by</h2>
    </div>
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-[2] w-[120px] bg-gradient-to-r from-white to-transparent max-md:w-10" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-[2] w-[120px] bg-gradient-to-l from-white to-transparent max-md:w-10" />
      <div className="flex w-max animate-marquee-scroll">
        {[...Array(2)].map((_, setIdx) => (
          <div className="flex flex-shrink-0 gap-9 pr-9 max-md:gap-5 max-md:pr-5" key={setIdx} aria-hidden={setIdx === 1}>
            {badges.map((b, i) => (
              <div key={`${setIdx}-${i}`}
                   className="flex cursor-default items-center gap-2.5 rounded-full border border-eco-green/10 bg-beige-soft px-6 py-3 whitespace-nowrap transition-all hover:-translate-y-0.5 hover:border-eco-green/30 hover:bg-eco-green/5 hover:shadow-md hover:shadow-eco-green/10">
                <span className="flex text-eco-green opacity-70 group-hover:opacity-100">{b.icon}</span>
                <span className="text-sm font-medium text-text-muted group-hover:text-text-dark">{b.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustedMarquee;
