import {
  GraduationCap,
  Building2,
  Rocket,
  Scissors,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { AudienceItem, TARGET_AUDIENCE } from '../data/agencyData';

function AudienceIcon({ type }: { type: AudienceItem['icon'] }) {
  switch (type) {
    case 'retail':
      return <Store className="w-5 h-5" aria-hidden="true" />;
    case 'restaurant':
      return <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />;
    case 'salon':
      return <Scissors className="w-5 h-5" aria-hidden="true" />;
    case 'clinic':
      return <Stethoscope className="w-5 h-5" aria-hidden="true" />;
    case 'coaching':
      return <GraduationCap className="w-5 h-5" aria-hidden="true" />;
    case 'realestate':
      return <Building2 className="w-5 h-5" aria-hidden="true" />;
    case 'startup':
      return <Rocket className="w-5 h-5" aria-hidden="true" />;
  }
}

export function AudienceSection() {
  return (
    <section
      id="who-we-help"
      className="bg-bg-surface py-20 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        <div
          data-reveal
          className="text-center flex flex-col items-center gap-2 max-w-2xl mx-auto"
        >
          <span className="text-[13px] font-semibold uppercase tracking-wider text-accent-bright">
            Who I Help
          </span>
          <h2 className="font-display text-[28px] leading-[36px] md:text-[38px] md:leading-[46px] tracking-[-0.025em] font-bold text-white text-balance">
            Digital Experiences for Ambitious Industries
          </h2>
          <p className="text-[15px] leading-[24px] text-text-muted">
            Different industries have different customer journeys. The digital experience should reflect the way people discover, compare and choose your business.
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {TARGET_AUDIENCE.map((item) => (
            <article
              key={item.id}
              data-reveal
              className="h-full bg-bg-base border border-border-subtle hover:border-accent/55 rounded-2xl p-5 flex flex-col gap-4 transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-accent-soft border border-accent/25 text-accent-bright flex items-center justify-center shrink-0">
                <AudienceIcon type={item.icon} />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-[16px] leading-[23px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[21px] text-text-muted">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
