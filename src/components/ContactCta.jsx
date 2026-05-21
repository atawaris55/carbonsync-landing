import { ArrowRight } from 'lucide-react';

const ContactCta = () => (
  <section id="contact-forms" className="bg-[#10141a] py-8 px-[5%]">
    <div className="max-w-[1200px] mx-auto flex justify-center items-center gap-6 max-md:flex-col max-md:text-center max-md:gap-4">
      <h2 className="font-heading text-[1.6rem] font-medium text-white m-0 leading-relaxed">
        Ready to take meaningful action on your<br />
        <span className="text-eco-green font-semibold">ESG</span> journey?
      </h2>
      <button className="bg-eco-green text-white border-none rounded-full font-bold text-base px-9 py-4 cursor-pointer inline-flex items-center gap-2 transition-all hover:bg-eco-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-eco-green/35 active:scale-95 flex-shrink-0">
        Contact us <ArrowRight size={18} />
      </button>
    </div>
  </section>
);

export default ContactCta;
