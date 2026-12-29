import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS, SERVICES, ServiceCategory } from '../data/agencyData';
import { PGLogo } from './PGLogo';

interface FooterProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

export function Footer({ onOpenInquiry }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" aria-label="Prashant Gautam home"><PGLogo subtitle="Digital partner" /></a>
            <p className="footer-description">
              Modern websites and practical digital solutions to help
              independent businesses grow with confidence.
            </p>
            <div className="social-links">
              <a className="social-link" href={BRAND_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={15} aria-hidden="true" />
              </a>
              <a className="social-link" href={BRAND_INFO.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={15} aria-hidden="true" />
              </a>
              <a className="social-link" href={BRAND_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <MessageCircle size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}><a href={item.href}>{item.label === 'Who We Help' ? 'Who I Help' : item.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <ul className="footer-links">
              {SERVICES.map((service) => (
                <li key={service.id}><a href="/services">{service.title}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h3>Say hello</h3>
            <ul className="footer-links">
              <li><a href={BRAND_INFO.emailHref}><Mail size={13} /> {BRAND_INFO.email}</a></li>
              <li><a href={BRAND_INFO.phoneHref}><Phone size={13} /> {BRAND_INFO.phoneDisplay}</a></li>
              <li><a href={BRAND_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={13} /> WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-contact-cta">
          <span>Have a good one in mind?</span>
          <button type="button" onClick={() => onOpenInquiry('Project inquiry')} aria-label="Start a project inquiry">
            Let&apos;s talk <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="footer-bottom">
          <span>{BRAND_INFO.copyright}</span>
          <span>Designed &amp; built by Prashant Gautam</span>
        </div>
      </div>
    </footer>
  );
}
