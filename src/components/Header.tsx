import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, ServiceCategory } from '../data/agencyData';
import { PGLogo } from './PGLogo';

interface HeaderProps {
  activeSection: string;
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function Header({ activeSection, onOpenInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="/" aria-label="Prashant Gautam home">
          <PGLogo />
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label === 'Who We Help' ? 'Who I Help' : item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="button-primary header-cta"
          onClick={() => onOpenInquiry("Let's talk")}
        >
          Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="mobile-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="mobile-panel" id="mobile-navigation">
          <nav aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label === 'Who We Help' ? 'Who I Help' : item.label}
              </a>
            ))}
            <button
              type="button"
              className="button-primary"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry("Let's talk");
              }}
            >
              Let&apos;s Talk <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
