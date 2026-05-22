import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Quem Somos', href: '#quem-somos' },
    { name: 'Empresas', href: '#empresas' },
    { name: 'Candidatos', href: '#candidatos' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={cn(
        'fixed w-[calc(100%-2rem)] max-w-7xl left-1/2 -translate-x-1/2 z-50 transition-all duration-300 rounded-2xl overflow-hidden',
        isScrolled ? 'top-2 md:top-4 bg-brand-graphite/95 backdrop-blur-md shadow-lg' : 'top-4 md:top-6 bg-brand-graphite shadow-md'
      )}
    >
      <div className={cn("mx-auto px-6 md:px-10 flex items-center justify-between", isScrolled ? "py-3" : "py-4")}>
        {/* Logo */}
        <div className="text-2xl font-serif font-bold text-white">
          gentea<span className="text-brand-gold">RH</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white/90 hover:text-brand-gold transition-colors text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#contato"
            className="inline-block bg-brand-gold hover:bg-brand-gold-hover text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm"
          >
            FALE CONOSCO
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-brand-graphite border-t border-white/10 px-6 py-4 space-y-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block text-white/90 hover:text-brand-gold transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center bg-brand-gold hover:bg-brand-gold-hover text-white px-6 py-3 rounded-full text-sm font-medium transition-colors mt-4 mb-2"
          >
            FALE CONOSCO
          </a>
        </motion.div>
      )}
    </header>
  );
}
