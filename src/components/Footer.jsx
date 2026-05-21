import { Leaf, Globe2, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { navLinks } from '../data/navLinks';

const Footer = () => (
  <footer id="contact" className="bg-beige-soft px-[5%] pb-6 pt-12 text-text-dark">
    <div className="mx-auto grid max-w-[1200px] gap-6 pb-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
      <div>
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-eco-green">
            <Leaf size={18} color="#fff" />
          </div>
          <span className="font-heading text-xl font-extrabold tracking-tight text-text-dark">
            Carbon<span className="text-eco-green">Sync</span>
          </span>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-text-muted">
          Advanced carbon accounting and net-zero intelligence for the modern enterprise.
        </p>
        <div className="flex gap-3">
          {[<Globe2 size={18} />, <ExternalLink size={18} />, <Mail size={18} />].map((icon, i) => (
            <a key={i} href="#contact"
               className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-mid/5 text-text-muted no-underline transition-all hover:bg-eco-green hover:text-white hover:-translate-y-0.5">
              {icon}
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-heading mb-4 text-sm font-bold text-text-dark">Quick Links</h4>
        <ul className="flex flex-col gap-2.5">
          {navLinks.map((l) => (
            <li key={l.name}>
              <a href={l.href} className="text-sm text-text-muted no-underline transition-colors hover:text-eco-green">{l.name}</a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-heading mb-4 text-sm font-bold text-text-dark">Services</h4>
        <ul className="flex flex-col gap-2.5">
          {['Carbon Footprinting', 'Supply Chain Analytics', 'ESG Disclosure', 'Net-Zero Advisory'].map((s) => (
            <li key={s}>
              <a href="#analytics" className="text-sm text-text-muted no-underline transition-colors hover:text-eco-green">{s}</a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-heading mb-4 text-sm font-bold text-text-dark">Contact Us</h4>
        <ul className="flex flex-col gap-2.5">
          <li className="flex items-start gap-3 text-sm text-text-muted">
            <Mail size={16} className="mt-0.5 flex-shrink-0 text-eco-green" />
            <a href="mailto:carbonsync.query@gmail.com" className="text-inherit no-underline hover:text-eco-green">carbonsync.query@gmail.com</a>
          </li>
          <li className="flex items-start gap-3 text-sm text-text-muted">
            <Phone size={16} className="mt-0.5 flex-shrink-0 text-eco-green" />
            <a href="tel:+919911875613" className="text-inherit no-underline hover:text-eco-green">+91-9911875613</a>
          </li>
          <li className="flex items-start gap-3 text-sm text-text-muted">
            <MapPin size={16} className="mt-0.5 flex-shrink-0 text-eco-green" />
            <span>Noida, Uttar Pradesh</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-forest-mid/10 pt-6 text-center text-sm text-text-muted">
      <p>© 2026 CarbonSync. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
