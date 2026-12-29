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
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.number}
                data-reveal
                className="h-full bg-bg-surface border border-border-subtle rounded-2xl p-6 flex flex-col gap-4"
              >
                <span className="font-mono text-[28px] leading-none font-medium text-accent-bright tabular-nums">
                  {step.number}
                </span>
                <div className="flex flex-col gap-2 pt-2 border-t border-border-subtle">
                  <h3 className="font-display text-[19px] leading-[26px] font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[23px] text-text-muted">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
