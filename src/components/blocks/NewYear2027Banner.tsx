import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { buildWhatsAppHref, type Locale } from '../../config/site';
import { trackEvent } from '../../config/analytics';
import { HOME_CONTENT } from '../../data/homeContent';
import { NewYear2027Character3D } from '../visuals/NewYear2027Character3D';

interface NewYear2027BannerProps {
  variant: 'hero' | 'offers';
  locale: Locale;
  pageSlug: string;
}

export function NewYear2027Banner({
  variant,
  locale,
  pageSlug,
}: NewYear2027BannerProps) {
  const [burstSignal, setBurstSignal] = useState(0);
  const copy = HOME_CONTENT[locale].newYear2027;
  const isHero = variant === 'hero';
  const isRtl = locale === 'ar';

  const handleCelebrate = () => {
    setBurstSignal((prev) => prev + 1);
  };

  return (
    <aside
      className={`alc-ny2027-banner alc-ny2027-banner--${variant}`}
      aria-label={copy.aria}
    >
      <div className="alc-ny2027-stage-col">
        <button
          type="button"
          className="alc-ny2027-stage-trigger"
          onClick={handleCelebrate}
          aria-label={copy.celebrateAria}
          title={copy.celebrateAria}
        >
          <NewYear2027Character3D
            burstSignal={burstSignal}
            compact={!isHero}
            useWebGL={isHero}
          />
        </button>
        <span className="alc-ny2027-year-chip" aria-hidden="true">
          2027
        </span>
      </div>

      <div className="alc-ny2027-body">
        <div className="alc-ny2027-kicker-row">
          <span className="alc-ny2027-kicker">{copy.kicker}</span>
          <span className="alc-ny2027-sep" aria-hidden="true">
            ·
          </span>
          <span className="alc-ny2027-gift">{copy.offer}</span>
        </div>

        <p className="alc-ny2027-headline">
          <strong>{copy.headline}</strong>
          <span className="alc-ny2027-sub"> — {copy.message}</span>
        </p>

        <div className="alc-ny2027-actions" dir={isRtl ? 'rtl' : 'ltr'}>
          <button
            type="button"
            className="alc-ny2027-burst-btn"
            onClick={handleCelebrate}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>{copy.celebrateLabel}</span>
          </button>

          {isHero ? (
            <a href="#offres" className="alc-ny2027-cta">
              <span>{copy.ctaHero}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>
          ) : (
            <a
              href={buildWhatsAppHref(copy.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="alc-ny2027-cta"
              onClick={() =>
                trackEvent('click_whatsapp', {
                  page: pageSlug,
                  placement: 'new_year_2027',
                })
              }
            >
              <span>{copy.ctaOffers}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
