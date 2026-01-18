import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Container } from '../base';
import { clinicData } from '@/data/clinic';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Početna' },
    { href: '/usluge', label: 'Naše usluge' },
    { href: '/nas-tim', label: 'Naš tim' },
    { href: '/cjenovnik', label: 'Cjenovnik' },
    { href: '/kontakt', label: 'Kontakt' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm shadow-md'
    }`}>
      <Container>
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 cursor-pointer group">
  {clinicData.haveLogo && <img
  src={clinicData.logo}
  alt="Dental Clinic Logo"
  className="h-full max-h-16 w-auto transition-transform duration-300 group-hover:scale-105"
/>

}

  {/* Ako želiš zadržati tekst pored loga na desktopu */}
  {clinicData.showLogoDescription &&<div>
    <div className="text-lg font-bold text-primary">{clinicData.doctorName}</div>
    <div className="text-xs text-text-muted">Stomatološka ordinacija</div>
  </div>}
</Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive(link.href)
                    ? 'bg-primary text-white shadow-md'
                    : 'text-text hover:bg-background-muted hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
  <a
    href={`tel:${clinicData.contact.phone}`}
    className="inline-flex items-center justify-center px-6 py-3 bg-accent text-white rounded-xl font-semibold hover:bg-accent-dark transition-all duration-200 cursor-pointer whitespace-nowrap shadow-lg hover:shadow-xl hover:scale-105"
  >
    <i className="ri-calendar-check-line mr-2"></i>
    Zakažite pregled
  </a>
</div>


          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2.5 rounded-xl text-text hover:bg-background-muted cursor-pointer transition-colors"
            aria-label="Toggle menu"
          >
            <i className={`${isOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive(link.href)
                      ? 'bg-primary text-white'
                      : 'text-text hover:bg-background-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
<div>
  <a
    href={`tel:${clinicData.contact.phone}`}
    className="inline-flex items-center justify-center px-6 py-3 bg-accent text-white rounded-xl font-semibold hover:bg-accent-dark transition-all duration-200 cursor-pointer whitespace-nowrap shadow-lg hover:shadow-xl hover:scale-105"
  >
    <i className="ri-calendar-check-line mr-2"></i>
    Zakažite pregled
  </a>
</div>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
};
