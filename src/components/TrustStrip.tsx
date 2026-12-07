import { MapPin, ShieldCheck, Star, Clock, CheckCircle2 } from 'lucide-react';
import { site } from '../data/site';

interface TrustStripProps {
  tone?: 'dark' | 'light';
}

export function TrustStrip({ tone = 'dark' }: TrustStripProps) {
  const { googleRating, insured, yearsInBusiness } = site.verification;
  const { freeEstimatesConfirmed, cityRegion } = site.business;

  const itemClass =
    tone === 'dark'
      ? 'inline-flex items-center gap-1.5 text-sm text-white/90 font-medium'
      : 'inline-flex items-center gap-1.5 text-sm text-[#0E1116] font-medium';

  const iconClass = tone === 'dark' ? 'w-4 h-4 text-[#FFC72C] shrink-0' : 'w-4 h-4 text-[#1456C8] shrink-0';

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Company trust details">
      {googleRating.verified && (
        <span className={itemClass}>
          <Star className={iconClass} aria-hidden="true" />
          <span className="tabular-nums">
            {googleRating.rating} ({googleRating.count} Google reviews)
          </span>
        </span>
      )}

      {insured.verified && (
        <span className={itemClass}>
          <ShieldCheck className={iconClass} aria-hidden="true" />
          <span>{insured.label}</span>
        </span>
      )}

      {freeEstimatesConfirmed && (
        <span className={itemClass}>
          <CheckCircle2 className={iconClass} aria-hidden="true" />
          <span>Free estimates</span>
        </span>
      )}

      <span className={itemClass}>
        <MapPin className={iconClass} aria-hidden="true" />
        <span>Serving {cityRegion}</span>
      </span>

      {yearsInBusiness.verified && (
        <span className={itemClass}>
          <Clock className={iconClass} aria-hidden="true" />
          <span className="tabular-nums">{yearsInBusiness.years} years in business</span>
        </span>
      )}
    </div>
  );
}
