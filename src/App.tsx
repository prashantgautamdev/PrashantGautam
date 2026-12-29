import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, ServiceCategory } from './data/agencyData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeSections } from './components/HomeSections';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AudienceSection } from './components/AudienceSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';

const PAGE_METADATA: Record<string, { title: string; description: string }> = {
  home: {
    title: 'Prashant Gautam — Digital Growth',
    description:
      'Helping local businesses grow online with modern websites and digital growth systems by Prashant Gautam.',
  },
  services: {
    title: 'Services — Prashant Gautam',
    description:
      'Website development, e-commerce, Google Business Profile, WhatsApp integration, and digital growth services.',
  },
  projects: {
    title: 'Projects — Prashant Gautam',
    description:
      'Explore demo concepts for business websites and e-commerce stores by Prashant Gautam.',
  },
  'who-we-help': {
    title: 'Who I Help — Prashant Gautam',
    description:
      'Digital growth services for local shops, restaurants, salons, clinics, coaching centres, and small businesses.',
  },
  process: {
    title: 'Process — Prashant Gautam',
    description:
      'Learn how we plan, design, build, and launch your website and digital growth setup.',
  },
  contact: {
    title: 'Contact — Prashant Gautam',
    description:
      'Contact Prashant Gautam by phone, email, WhatsApp, or project inquiry.',
  },
};

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const currentPage =
    NAV_ITEMS.find((item) => item.href === pathname) ?? NAV_ITEMS[0];
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState('New Project Inquiry');
  const [inquiryService, setInquiryService] =
    useState<ServiceCategory>('Website Development');

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    if (elements.length === 0) return;

    const revealAll = () => {
      elements.forEach((element) => {
        element.dataset.revealed = 'true';
      });
    };

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            entry.target.dataset.revealed = 'true';
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const metadata = PAGE_METADATA[currentPage.id] ?? PAGE_METADATA.home;
    const canonicalUrl = new URL(currentPage.href, window.location.origin).href;
    document.title = metadata.title;

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (description) description.content = metadata.description;

    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonical) canonical.href = canonicalUrl;

    const openGraphTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]'
    );
    if (openGraphTitle) openGraphTitle.content = metadata.title;

    const openGraphDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]'
    );
    if (openGraphDescription) openGraphDescription.content = metadata.description;

    const openGraphUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (openGraphUrl) openGraphUrl.content = canonicalUrl;
  }, [currentPage.href, currentPage.id]);

  const handleOpenInquiry = useCallback(
    (context = 'New Project Inquiry', defaultService?: ServiceCategory) => {
      setInquiryContext(context);
      if (defaultService) {
        setInquiryService(defaultService);
      }
      setInquiryOpen(true);
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-bg-base text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bg-surface focus:px-4 focus:py-3 focus:text-white focus:ring-2 focus:ring-accent-bright"
      >
        Skip to content
      </a>
      <Header
        activeSection={currentPage.id}
        onOpenInquiry={handleOpenInquiry}
      />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {currentPage.id === 'home' && (
          <>
            <Hero onOpenInquiry={handleOpenInquiry} />
            <ServicesSection onOpenInquiry={handleOpenInquiry} />
            <ProjectsSection onOpenInquiry={handleOpenInquiry} />
            <AudienceSection />
            <HomeSections onOpenInquiry={handleOpenInquiry} />
          </>
        )}
        {currentPage.id === 'services' && (
          <ServicesSection onOpenInquiry={handleOpenInquiry} />
        )}
        {currentPage.id === 'projects' && (
          <ProjectsSection onOpenInquiry={handleOpenInquiry} />
        )}
        {currentPage.id === 'who-we-help' && <AudienceSection />}
        {currentPage.id === 'process' && (
          <ProcessSection onOpenInquiry={handleOpenInquiry} />
        )}
        {currentPage.id === 'contact' && (
          <ContactPage onOpenInquiry={handleOpenInquiry} />
        )}
      </main>

      <Footer
        onOpenInquiry={handleOpenInquiry}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        contextLabel={inquiryContext}
        defaultService={inquiryService}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
