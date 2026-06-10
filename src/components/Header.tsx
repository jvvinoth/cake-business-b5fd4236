import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteInfo } from '../lib/siteContent';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Cakes', href: '#cakes' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'About', href: '#about' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-cream/95 backdrop-blur-xl shadow-soft text-text'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="font-display font-bold text-2xl tracking-tight transition-colors"
            >
              {siteInfo.businessName}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-body font-medium transition-colors hover:text-accent ${
                    isScrolled ? 'text-text' : 'text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a
                href="#cakes"
                onClick={(e) => handleNavClick(e, '#cakes')}
                className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3 rounded-full font-semibold transition-all hover:brightness-110 hover:-translate-y-0.5 shadow-lg"
              >
                Order Now →
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 transition-transform hover:scale-110"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[9999] bg-cream animate-fadeIn md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-6 p-2"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-text" />
            </button>

            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-display text-3xl font-bold text-text transition-colors hover:text-accent"
                style={{
                  animation: `slideDown 0.3s ease-out ${index * 0.1}s both`,
                }}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#cakes"
              onClick={(e) => handleNavClick(e, '#cakes')}
              className="inline-flex items-center gap-2 bg-accent text-white px-10 py-4 rounded-full font-semibold text-lg transition-all hover:brightness-110 mt-4"
              style={{ animation: 'slideDown 0.3s ease-out 0.4s both' }}
            >
              Order Now →
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
