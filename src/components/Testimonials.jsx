import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section className="bg-beige-soft py-[60px] px-[5%]">
      <div className="max-w-[900px] mx-auto">
        <div className="text-center max-w-[700px] mx-auto mb-8">
          <span className="block text-xs font-extrabold uppercase tracking-widest text-eco-green mb-4">Testimonials</span>
          <h2 className="font-heading text-[clamp(2rem,3.5vw,3rem)] font-extrabold text-text-dark">What our customers say</h2>
        </div>

        <motion.div
          className="bg-white rounded-2xl p-8 max-md:p-6 text-center shadow-lg shadow-forest-mid/5 mb-8 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[5rem] font-heading text-eco-green/20 leading-none pointer-events-none">"</div>
          <div className="text-base leading-relaxed text-text-dark font-medium mb-6 relative z-10">
            {testimonials[activeTestimonial].quote}
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-bold text-text-dark">{testimonials[activeTestimonial].name}</span>
            <span className="text-sm text-text-muted">{testimonials[activeTestimonial].position}</span>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              className="w-12 h-12 rounded-full bg-forest-deep text-white flex items-center justify-center cursor-pointer border-none transition-all hover:bg-eco-green hover:scale-105"
              onClick={() => setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full border-none transition-all cursor-pointer ${
                    i === activeTestimonial ? 'bg-eco-green scale-110' : 'bg-forest-mid/10'
                  }`}
                  onClick={() => setActiveTestimonial(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              className="w-12 h-12 rounded-full bg-forest-deep text-white flex items-center justify-center cursor-pointer border-none transition-all hover:bg-eco-green hover:scale-105"
              onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
