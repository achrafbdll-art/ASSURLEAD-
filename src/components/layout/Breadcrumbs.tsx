import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import type { BreadcrumbItem } from '../../types/seo';
import type { Locale } from '../../config/site';

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  locale?: Locale;
}

const BREADCRUMB_ARIA: Record<Locale, string> = {
  fr: "Fil d'Ariane",
  ar: 'مسار التنقل',
  en: 'Breadcrumb navigation',
};

export function Breadcrumbs({ items, locale = 'fr' }: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="alc-breadcrumb-shell">
      <div className="container">
        <nav
          className="breadcrumb-nav alc-breadcrumb-nav"
          aria-label={BREADCRUMB_ARIA[locale]}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <span key={`${item.label}-${idx}`} className="alc-breadcrumb-item">
                {idx === 0 && <Home size={13} aria-hidden="true" />}
                {item.to && !isLast ? (
                  <Link to={item.to}>{item.label}</Link>
                ) : (
                  <span className="breadcrumb-current" aria-current="page">
                    {item.label}
                  </span>
                )}
                {!isLast && (
                  <ChevronRight
                    size={13}
                    className="breadcrumb-separator"
                    aria-hidden="true"
                  />
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
