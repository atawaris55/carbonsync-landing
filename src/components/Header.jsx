import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { navLinks } from '../data/navLinks';
import logoImg from '../logo.jpg';

const Header = ({ isScrolled, handleNavClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-[5%] transition-all duration-500 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-lg border-b border-forest-mid/10 shadow-lg shadow-black/5 py-2'
          : 'py-3'
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 no-underline" onClick={(e) => handleNavClick(e, '#hero')}>
          <img src={logoImg} alt="CarbonSync Logo" className="h-[52px] w-auto object-contain rounded-lg transition-transform hover:scale-[1.02]" />
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.name} className="relative flex items-center h-full group">
                <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}
                   className="text-sm font-semibold text-text-muted no-underline transition-colors hover:text-eco-green flex items-center gap-1">
                  {link.name} <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                </a>
                <div className="absolute top-full left-1/2 -translate-x-1/2 translate-y-2.5 bg-white min-w-[180px] rounded-xl shadow-lg border border-black/5 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50">
                  {link.dropdown.map((sub) => (
                    <a key={sub.name} href={sub.href} onClick={(e) => handleNavClick(e, sub.href)}
                       className="block px-4 py-2.5 text-sm font-medium text-text-dark no-underline rounded-lg transition-all hover:bg-[#f1f8e9] hover:text-eco-green hover:pl-5 whitespace-nowrap">
                      {sub.name}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)}
                 className="text-sm font-semibold text-text-muted no-underline transition-colors hover:text-eco-green relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-eco-green after:transition-all hover:after:w-full">
                {link.name}
              </a>
            )
          )}
          <button className="bg-eco-green text-white border-none rounded-full font-bold text-sm px-5 py-2 cursor-pointer inline-flex items-center gap-2 transition-all hover:bg-eco-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-eco-green/35 active:scale-95">
            Get Started
          </button>
        </nav>

        <button className="md:hidden bg-none border-none text-text-dark cursor-pointer" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="flex flex-col gap-3 py-4 md:hidden"
        >
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.name}>
                <span className="block text-xs font-bold text-text-muted py-3">{link.name}</span>
                <div className="flex flex-col gap-1 pl-4">
                  {link.dropdown.map((sub) => (
                    <a key={sub.name} href={sub.href} onClick={(e) => { handleNavClick(e, sub.href); setMobileMenuOpen(false); }}
                       className="text-sm font-semibold text-text-dark no-underline py-2 border-b border-forest-mid/10">
                      {sub.name}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={link.name} href={link.href} onClick={(e) => { handleNavClick(e, link.href); setMobileMenuOpen(false); }}
                 className="text-sm font-semibold text-text-dark no-underline py-3 border-b border-forest-mid/10">
                {link.name}
              </a>
            )
          )}
          <button className="bg-eco-green text-white border-none rounded-full font-bold text-sm px-6 py-2.5 w-full cursor-pointer">
            Get Started
          </button>
        </motion.nav>
      )}
    </header>
  );
};

export default Header;
