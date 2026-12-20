import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { BreadcrumbItem } from '../../types/seo';
import type { Locale } from '../../config/site';
import { trackPageView } from '../../config/analytics';
import { Header } from './Header';
import { Breadcrumbs } from './Breadcrumbs';
import { Footer } from './Footer';
import { FloatingContactActions } from './FloatingContactActions';
import { CookieBanner } from './CookieBanner';
import { BusinessCardModal } from './BusinessCardModal';

interface SiteLayoutProps {
  children: ReactNode;
  locale?: Locale;
  pageSlug: string;
  whatsappText: string;
  breadcrumbs?: BreadcrumbItem[];
}

const SKIP_LABELS: Record<Locale, string> = {
  fr: 'Aller au contenu principal',
  ar: 'انتقل إلى المحتوى الرئيسي',
  en: 'Skip to main content',
};

export function SiteLayout({
  children,
  locale = 'fr',
  pageSlug,
  whatsappText,
  breadcrumbs,
}: SiteLayoutProps) {
  const lastTrackedPathRef = useRef<string | null>(null);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const openCardModal = useCallback(() => setCardModalOpen(true), []);
  const closeCardModal = useCallback(() => setCardModalOpen(false), []);

  useEffect(() => {
    const dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', locale);
    document.documentElement.setAttribute('dir', dir);
    document.body.setAttribute('dir', dir);
  }, [locale]);

  useEffect(() => {
    if (lastTrackedPathRef.current === pageSlug) return;
    lastTrackedPathRef.current = pageSlug;
    trackPageView(pageSlug);
  }, [pageSlug]);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        {SKIP_LABELS[locale]}
      </a>

      <Header locale={locale} onOpenBusinessCard={openCardModal} />

      <main id="main-content" tabIndex={-1}>
        <Breadcrumbs items={breadcrumbs} locale={locale} />
        {children}
      </main>

      <Footer
        locale={locale}
        pageSlug={pageSlug}
        onOpenBusinessCard={openCardModal}
      />

      <FloatingContactActions
        whatsappText={whatsappText}
        pageSlug={pageSlug}
        locale={locale}
      />

      <CookieBanner locale={locale} />

      <BusinessCardModal
        open={cardModalOpen}
        onClose={closeCardModal}
        locale={locale}
        pageSlug={pageSlug}
      />
    </>
  );
}
