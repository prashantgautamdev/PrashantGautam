import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Palette,
  Smartphone,
  TrendingUp,
  Search,
  Layers3,
  ClipboardCheck,
  Rocket,
} from 'lucide-react';
import {
  PROCESS_STEPS,
  ServiceCategory,
  WHY_CHOOSE_ME,
  WhyChooseItem,
} from '../data/agencyData';

interface ProcessSectionProps {
  onOpenInquiry: (context?: string, defaultService?: ServiceCategory) => void;
}

function WhyIcon({ type }: { type: WhyChooseItem['icon'] }) {
  switch (type) {
    case 'palette':
      return <Palette className="w-5 h-5" aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="w-5 h-5" aria-hidden="true" />;
    case 'code':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ProcessSection({ onOpenInquiry }: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState('01');
  return (
    <section
      id="process"
      className="bg-bg-base py-20 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-20">
        {/* Why Choose Me */}
        <div className="flex flex-col gap-10">
          <div data-reveal className="flex flex-col gap-2 max-w-2xl">
            <span className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
              Why Choose Me
            </span>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[38px] md:leading-[46px] tracking-[-0.025em] font-bold text-white text-balance">
              Focused on Speed, Clarity, and Real Results
            </h2>
          </div>

          <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border-subtle rounded-2xl bg-bg-surface divide-y sm:divide-y-0 sm:divide-x divide-border-subtle overflow-hidden">
            {WHY_CHOOSE_ME.map((item) => (
              <div data-reveal key={item.id} className="p-6 flex flex-col gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-accent-soft border border-accent/25 text-accent-bright flex items-center justify-center shrink-0">
                  <WhyIcon type={item.icon} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[17px] leading-[24px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seven-step delivery process */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div data-reveal className="flex flex-col gap-2 max-w-2xl">
              <span className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
                7-Step Process
              </span>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[38px] md:leading-[46px] tracking-[-0.025em] font-bold text-white text-balance">
                A Clear Path from First Brief to Ongoing Support
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry('Start Step 1: Call / WhatsApp Chat')}
              className="inline-flex items-center justify-center gap-2 self-start md:self-auto bg-accent hover:bg-accent-bright text-white px-5 py-3 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
            >
              <span>Start Step 01</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {PROCESS_STEPS.map((step) => {
              const isActive = activeStep === step.number;
              return (
                <button type="button" key={step.number} data-reveal aria-expanded={isActive}
                  onClick={() => setActiveStep(isActive ? '' : step.number)}
                  className={`h-full text-left bg-bg-surface border rounded-2xl p-6 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${isActive ? 'border-accent/70 bg-accent-soft/40' : 'border-border-subtle'}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[28px] leading-none font-medium text-accent-bright tabular-nums">{step.number}</span>
                    <span className="text-accent-bright text-xl" aria-hidden="true">{isActive ? '−' : '+'}</span>
                  </div>
                  <div className="flex flex-col gap-2 pt-3 border-t border-border-subtle">
                    <h3 className="font-display text-[17px] leading-[24px] font-bold text-white">{step.title}</h3>
                    {isActive && <p className="text-[13px] leading-[21px] text-text-muted">{step.description}</p>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
