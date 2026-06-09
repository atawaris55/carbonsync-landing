import { ArrowRight } from 'lucide-react';

const ContactCta = () => (
  <section id="contact-forms" className="bg-bg-tertiary py-10 px-6 md:px-8 border-t border-b border-slate-200">
    <div className="container-max flex justify-center items-center gap-8 max-md:flex-col max-md:text-center max-md:gap-4">
      <h2 className="text-xl md:text-2xl font-semibold text-text-primary m-0 leading-relaxed">
        Ready to take meaningful action on your ESG journey?
      </h2>
      <button className="btn-primary text-xs px-6 py-3 flex-shrink-0">
        Contact us <ArrowRight size={14} />
      </button>
    </div>
  </section>
);

export default ContactCta;
