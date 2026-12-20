import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CreditCard } from 'lucide-react';
import { HEADER_NAV_LINKS } from '../../data/routesMeta';
import {
  getFrBasePath,
  getLocalizedPath,
  SITE_CONFIG,
  type Locale,
} from '../../config/site';
import { GoogleCircleIcon } from '../common/GoogleCircleIcon';

interface HeaderProps {
  locale: Locale;
  onOpenBusinessCard?: () => void;
}

const HOME_LABELS: Record<Locale, string> = {
  fr: 'Accueil',
  ar: 'الرئيسية',
  en: 'Home',
};

const AUDIT_LABELS: Record<Locale, string> = {
  fr: 'Audit gratuit',
  ar: 'تدقيق مجاني',
  en: 'Free Audit',
};

const NAV_ARIA: Record<Locale, string> = {
  fr: 'Navigation principale',
  ar: 'التنقل الرئيسي',
  en: 'Main navigation',
};

const MENU_ARIA: Record<Locale, string> = {
  fr: 'Menu mobile',
  ar: 'القائمة',
  en: 'Mobile menu',
};

const ADDRESS_ARIA: Record<Locale, string> = {
  fr: 'Adresse AssurLeadCom sur Google Maps',
  ar: 'موقع AssurLeadCom على خرائط جوجل',
  en: 'AssurLeadCom address on Google Maps',
};

const CARD_BTN_LABELS: Record<Locale, string> = {
  fr: 'Ma carte de visite',
  ar: 'بطاقة العمل',
  en: 'Business card',
};

const LANG_SWITCHER_ITEMS: ReadonlyArray<{
  code: Locale;
  shortLabel: string;
  hrefLang: string;
  ariaLabel: string;
}> = [
  { code: 'fr', shortLabel: 'FR', hrefLang: 'fr-MA', ariaLabel: 'Version française' },
  { code: 'ar', shortLabel: 'العربية', hrefLang: 'ar-MA', ariaLabel: 'النسخة العربية' },
  { code: 'en', shortLabel: 'EN', hrefLang: 'en', ariaLabel: 'English version' },
];

export function Header({ locale, onOpenBusinessCard }: HeaderProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const desktopMq = window.matchMedia('(min-width: 1025px)');
    const handleViewportChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        setMenuOpen(false);
      }
    };
    handleViewportChange(desktopMq);
    desktopMq.addEventListener('change', handleViewportChange);
    return () => desktopMq.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    const dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.body.dir = dir;
  }, [locale]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      document.body.classList.remove('alc-menu-open');
      return;
    }
    document.body.style.overflow = 'hidden';
    document.body.classList.add('alc-menu-open');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('alc-menu-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.classList.remove('theme-light');
    document.body.classList.remove('theme-light');
    try {
      window.localStorage.removeItem('alc_theme');
    } catch {
      // Ignore storage errors
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentFrBase = getFrBasePath(location.pathname);
  const homePath = getLocalizedPath('/', locale);
  const auditPath = getLocalizedPath('/contact', locale);

  const navLinks = [
    {
      label: HOME_LABELS[locale],
      to: homePath,
    },
    ...HEADER_NAV_LINKS.map((item) => ({
      label: item.labels[locale],
      to: getLocalizedPath(item.to, locale),
    })),
  ];

  const normalizeNavPath = (p: string) =>
    p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
  const currentPathNormalized = normalizeNavPath(location.pathname);

  return (
    <nav
      id="navbar"
      className={scrolled ? 'scrolled' : undefined}
      aria-label={NAV_ARIA[locale]}
    >
      <div className="container nav-container">
        <Link
          to={homePath}
          className="logo"
          aria-label={`${SITE_CONFIG.brandName} — ${HOME_LABELS[locale]}`}
        >
          <div className="logo-icon">
            <img
              src="/logo-premium.svg"
              alt=""
              className="logo-emblem"
              width={22}
              height={24}
              decoding="async"
            />
          </div>
          <span className="logo-text alc-brand-wordmark">
            Assur<span className="neon">Lead</span>Com
          </span>
        </Link>

        <ul
          className={`nav-links${menuOpen ? ' active' : ''}`}
          id="nav-links-menu"
        >
          {navLinks.map((item) => {
            const targetNorm = normalizeNavPath(item.to);
            const isSectionParent =
              targetNorm.endsWith('/expertise') ||
              targetNorm.endsWith('/realisations');
            const isActive =
              currentPathNormalized === targetNorm ||
              (isSectionParent &&
                currentPathNormalized.startsWith(`${targetNorm}/`));
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={isActive ? 'active' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              to={auditPath}
              className="btn btn-primary btn-sm"
              onClick={() => setMenuOpen(false)}
            >
              {AUDIT_LABELS[locale]}
            </Link>
          </li>
        </ul>

        <div className="nav-right">
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="alc-header-google"
            aria-label={ADDRESS_ARIA[locale]}
            title={ADDRESS_ARIA[locale]}
          >
            <GoogleCircleIcon size={16} />
          </a>

          <a
            href={SITE_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="alc-header-social"
            aria-label={`${SITE_CONFIG.brandName} Facebook`}
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>

          {onOpenBusinessCard && (
            <button
              type="button"
              className="alc-header-card"
              onClick={onOpenBusinessCard}
              aria-label={CARD_BTN_LABELS[locale]}
              title={CARD_BTN_LABELS[locale]}
            >
              <CreditCard size={15} aria-hidden="true" />
            </button>
          )}

          <div
            className="alc-lang-switcher"
            role="navigation"
            aria-label={
              locale === 'ar'
                ? 'اختيار اللغة'
                : locale === 'en'
                  ? 'Language selector'
                  : 'Choix de la langue'
            }
          >
            {LANG_SWITCHER_ITEMS.map((langItem) => {
              const targetUrl = getLocalizedPath(currentFrBase, langItem.code);
              const isCurrent = locale === langItem.code;
              return (
                <Link
                  key={langItem.code}
                  to={targetUrl}
                  hrefLang={langItem.hrefLang}
                  className={`alc-lang-link${isCurrent ? ' is-current' : ''}`}
                  aria-label={langItem.ariaLabel}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {langItem.shortLabel}
                </Link>
              );
            })}
          </div>

          <button
            ref={menuToggleRef}
            type="button"
            id="mobile-menu-toggle"
            className={`mobile-menu-toggle${menuOpen ? ' active' : ''}`}
            aria-label={MENU_ARIA[locale]}
            aria-expanded={menuOpen}
            aria-controls="nav-links-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
