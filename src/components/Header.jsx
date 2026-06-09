import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/navLinks';
import logoImg from '../logo.jpg';

const Header = ({ isScrolled, handleNavClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-8 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 border-b border-slate-200 shadow-soft py-3'
          : 'py-4'
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 no-underline" onClick={(e) => handleNavClick(e, '#hero')}>
          <img src={logoImg} alt="CarbonSync Logo" className="h-[38px] w-auto object-contain rounded-md" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.name} className="relative flex items-center h-full group">
                <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}
                   className="text-sm font-medium text-text-muted no-underline transition-all duration-200 hover:text-text-primary flex items-center gap-1">
                  {link.name} <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180 opacity-50" />
                </a>
                <div className="absolute top-full left-1/2 -translate-x-1/2 translate-y-2 bg-white min-w-[200px] rounded-lg shadow-card border border-slate-100 p-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0.5 transition-all duration-200 z-50">
                  {link.dropdown.map((sub) => (
                    <a key={sub.name} href={sub.href} onClick={(e) => handleNavClick(e, sub.href)}
                       className="block px-4 py-2 text-xs font-medium text-text-secondary no-underline rounded-md transition-all duration-150 hover:bg-bg-secondary hover:text-primary-green whitespace-nowrap">
                      {sub.name}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={link.name} href={link.href} onClick={(e) => handleNavClick(e, link.href)}
                 className="text-sm font-medium text-text-muted no-underline transition-all duration-200 hover:text-text-primary relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-primary-green after:transition-all after:duration-200 hover:after:w-full">
                {link.name}
              </a>
            )
          )}
          <button className="btn-primary text-xs px-5 py-2">
            Get Started
          </button>
        </nav>

        <button className="md:hidden bg-transparent border-none text-text-primary cursor-pointer p-1" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col gap-1 pt-6 pb-4 md:hidden"
          >
            {navLinks.map((link, idx) =>
              link.dropdown ? (
                <div key={link.name}>
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="block text-xs font-bold text-text-muted uppercase tracking-wider py-3"
                  >{link.name}</motion.span>
                  <div className="flex flex-col gap-1 pl-4">
                    {link.dropdown.map((sub) => (
                      <a key={sub.name} href={sub.href} onClick={(e) => { handleNavClick(e, sub.href); setMobileMenuOpen(false); }}
                         className="text-sm font-medium text-text-secondary no-underline py-2.5 border-b border-black/[0.06] transition-colors hover:text-primary-blue">
                        {sub.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { handleNavClick(e, link.href); setMobileMenuOpen(false); }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-sm font-medium text-text-secondary no-underline py-3 border-b border-black/[0.06] transition-colors hover:text-primary-blue"
                >
                  {link.name}
                </motion.a>
              )
            )}
            <button className="btn-primary w-full justify-center mt-4">
              Get Started
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
