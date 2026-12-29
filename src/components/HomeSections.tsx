import { ArrowRight, BadgeCheck, Clock3, Compass, MessageCircle, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { useState } from 'react';
import { BRAND_INFO, ServiceCategory } from '../data/agencyData';

interface HomeSectionsProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

const problems = [
  { title: 'Your business is hard to find', text: 'Make it easier for customers to discover what you offer, where you are, and how to reach you.', icon: Compass },
  { title: 'Your website does not build trust', text: 'Present your services, work and contact details in a clear, polished experience that feels credible.', icon: ShieldCheck },
  { title: 'Enquiries get lost in the process', text: 'Create direct paths to call, WhatsApp, enquire or book—without making customers search for the next step.', icon: Target },
];

const benefits = [
  { title: 'Built around your goals', text: 'The right pages and features for your business—not a one-size-fits-all template.', icon: Target },
  { title: 'Designed for every screen', text: 'A considered mobile, tablet and desktop experience with performance in mind.', icon: BadgeCheck },
  { title: 'A clear, direct collaboration', text: 'Work directly with Prashant, with practical communication from planning to launch.', icon: MessageCircle },
  { title: 'Support beyond launch', text: 'A dependable next step for updates, improvements and ongoing digital needs.', icon: Clock3 },
];

const faqs = [
  { q: 'What types of businesses do you work with?', a: 'I work with growing businesses including restaurants, retail stores, education providers, healthcare practices, real estate teams and startups.' },
  { q: 'Can you build a website from scratch?', a: 'Yes. We can plan the structure, design the experience and build a responsive website around your business goals and content.' },
  { q: 'Will my website work on mobile devices?', a: 'Yes. Responsive layouts are part of the build, with attention to readability, navigation and key actions on smaller screens.' },
  { q: 'Can customers contact me through WhatsApp?', a: 'Yes. WhatsApp click-to-chat links and relevant business enquiry flows can be included where they fit your workflow.' },
  { q: 'How do we get started?', a: 'Share a little about your business and what you need. We can discuss the scope, priorities and a sensible next step before work begins.' },
];

export function HomeSections({ onOpenInquiry }: HomeSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <>
      <section className="pg-section pg-problem">
        <div className="pg-wrap">
          <div className="pg-section-heading" data-reveal>
            <span className="pg-eyebrow">The digital experience matters</span>
            <h2>Good businesses deserve a <em>better online presence.</em></h2>
            <p>Customers make quick decisions. Your digital presence should help them understand your value and take the next step with confidence.</p>
          </div>
          <div className="pg-card-grid pg-three">
            {problems.map(({ title, text, icon: Icon }, i) => <article className="pg-feature-card" data-reveal key={title}>
              <span className="pg-card-index">0{i + 1}</span><span className="pg-icon"><Icon size={21} /></span>
              <h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="pg-section pg-benefits">
        <div className="pg-wrap">
          <div className="pg-split-heading" data-reveal>
            <div><span className="pg-eyebrow">Why work with me</span><h2>Thoughtful digital work.<br/><em>Clear business purpose.</em></h2></div>
            <p>From the first conversation to the final handover, the focus stays on useful design, dependable execution and a smooth experience for your customers.</p>
          </div>
          <div className="pg-card-grid pg-four">
            {benefits.map(({ title, text, icon: Icon }) => <article className="pg-benefit" data-reveal key={title}>
              <span className="pg-icon"><Icon size={20}/></span><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="pg-section pg-mini-process">
        <div className="pg-wrap pg-process-banner" data-reveal>
          <div><span className="pg-eyebrow">A considered process</span><h2>From first conversation<br/>to <em>confident launch.</em></h2><p>Clear milestones keep the project focused, collaborative and moving forward.</p></div>
          <div className="pg-process-list"><span>01 &nbsp; Discover the goals</span><span>02 &nbsp; Plan the experience</span><span>03 &nbsp; Design and develop</span><span>04 &nbsp; Review, launch and support</span></div>
          <a href="/process" className="pg-text-link">Explore the process <ArrowRight size={16}/></a>
        </div>
      </section>

      <section className="pg-section pg-faq">
        <div className="pg-wrap pg-faq-layout">
          <div data-reveal><span className="pg-eyebrow">Good to know</span><h2>Questions before<br/><em>getting started?</em></h2><p>Here are a few useful details. If your question is not covered, let's talk about your project.</p><button className="pg-button" onClick={() => onOpenInquiry('Ask a question')}>Ask a question <ArrowRight size={16}/></button></div>
          <div className="pg-faq-list" data-reveal>
            {faqs.map((item, i) => <div className="pg-faq-item" key={item.q}>
              <button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{item.q}</span><span className="pg-faq-plus">{openFaq === i ? '−' : '+'}</span></button>
              {openFaq === i && <p>{item.a}</p>}
            </div>)}
          </div>
        </div>
      </section>

      <section className="pg-bottom-cta">
        <div className="pg-wrap pg-cta-inner" data-reveal>
          <div><span className="pg-eyebrow">Have a project in mind?</span><h2>Let's make your next<br/>digital move <em>count.</em></h2><p>Tell me where your business is today and what you want to build next.</p></div>
          <div className="pg-cta-actions"><button className="pg-button pg-button-light" onClick={() => onOpenInquiry('Start a project')}>Discuss your project <ArrowRight size={16}/></button><a href={BRAND_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="pg-quiet-link"><MessageCircle size={16}/> Chat on WhatsApp</a></div>
        </div>
      </section>
    </>
  );
}
