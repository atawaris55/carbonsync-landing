import { Leaf, Globe2, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { navLinks } from '../data/navLinks';

const Footer = () => (
  <footer id="contact" className="bg-bg-tertiary border-t border-slate-200 px-6 md:px-8 pb-8 pt-16">
    <div className="mx-auto max-w-[1200px]">
      <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        {/* Brand */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-[#0F2921]">
              <Leaf size={16} color="#FFFFFF" />
            </div>
            <span className="text-lg font-bold text-text-primary">
              Carbon<span className="text-primary-green">Sync</span>
            </span>
          </div>
          <p className="mb-6 text-xs leading-relaxed text-text-muted max-w-[280px]">
            Advanced carbon accounting and net-zero intelligence for the modern enterprise.
          </p>
          <div className="flex gap-2">
            {[<Globe2 size={16} />, <ExternalLink size={16} />, <Mail size={16} />].map((icon, i) => (
              <a key={i} href="#contact"
                 className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 bg-white text-text-muted no-underline transition-all duration-200 hover:bg-slate-50 hover:text-primary-green hover:border-slate-350">
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-5 text-xs font-semibold text-text-primary uppercase tracking-wider">Quick Links</h4>
          <ul className="flex flex-col gap-2.5">
            {navLinks.map((l) => (
              <li key={l.name}>
                <a href={l.href} className="text-xs text-text-muted no-underline transition-colors duration-200 hover:text-primary-green">{l.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-5 text-xs font-semibold text-text-primary uppercase tracking-wider">Services</h4>
          <ul className="flex flex-col gap-2.5">
            {['Carbon Footprinting', 'Supply Chain Analytics', 'ESG Disclosure', 'Net-Zero Advisory'].map((s) => (
              <li key={s}>
                <a href="#analytics" className="text-xs text-text-muted no-underline transition-colors duration-200 hover:text-primary-green">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-5 text-xs font-semibold text-text-primary uppercase tracking-wider">Contact Us</h4>
          <ul className="flex flex-col gap-3.5">
            <li className="flex items-start gap-2.5 text-xs text-text-muted">
              <Mail size={14} className="mt-0.5 flex-shrink-0 text-primary-green" />
              <a href="mailto:carbonsync.query@gmail.com" className="text-inherit no-underline transition-colors hover:text-primary-green">carbonsync.query@gmail.com</a>
            </li>
            <li className="flex items-start gap-2.5 text-xs text-text-muted">
              <Phone size={14} className="mt-0.5 flex-shrink-0 text-primary-green" />
              <a href="tel:+919911875613" className="text-inherit no-underline transition-colors hover:text-primary-green">+91-9911875613</a>
            </li>
            <li className="flex items-start gap-2.5 text-xs text-text-muted">
              <MapPin size={14} className="mt-0.5 flex-shrink-0 text-primary-green" />
              <span>Noida, Uttar Pradesh</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
        <p>© 2026 CarbonSync. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-text-muted no-underline hover:text-primary-green transition-colors">Privacy Policy</a>
          <a href="#" className="text-text-muted no-underline hover:text-primary-green transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
