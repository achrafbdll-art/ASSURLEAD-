import { useId } from 'react';

export type Expertise3DDomainKey =
  | 'web'
  | 'marketing'
  | 'mobile'
  | 'crm'
  | 'cloud'
  | 'design';

export type Expertise3DSpecialtyKey =
  | 'site-vitrine'
  | 'site-ecommerce'
  | 'refonte-site'
  | 'laravel-app'
  | 'wordpress-site'
  | 'multilingue-site'
  | 'google-ads'
  | 'meta-ads'
  | 'linkedin-tiktok-ads'
  | 'seo-naturel'
  | 'conseil-strategie'
  | 'flutter-app'
  | 'evenement-congres'
  | 'livraison-logistique'
  | 'crm-sur-mesure'
  | 'logiciel-facturation'
  | 'automatisation-ia'
  | 'data-bi'
  | 'hebergement-cloud'
  | 'domaines-ma'
  | 'messagerie-pro'
  | 'maintenance-web'
  | 'securite-0908'
  | 'identite-visuelle'
  | 'ui-ux-design'
  | 'video-motion';

export type Expertise3DIconKey = Expertise3DDomainKey | Expertise3DSpecialtyKey;

interface Expertise3DIconProps {
  kind: Expertise3DIconKey;
  size?: 'sm' | 'lg';
  className?: string;
}

const ACCENT_PALETTE: Record<
  Expertise3DDomainKey,
  { top: string; left: string; right: string; glow: string; line: string }
> = {
  web: {
    top: '#34f57a',
    left: '#15803d',
    right: '#0f766e',
    glow: 'rgba(0, 255, 65, 0.34)',
    line: '#a7f3d0',
  },
  marketing: {
    top: '#2dd4bf',
    left: '#0f766e',
    right: '#115e59',
    glow: 'rgba(45, 212, 191, 0.34)',
    line: '#99f6e4',
  },
  mobile: {
    top: '#38bdf8',
    left: '#0369a1',
    right: '#1e3a8a',
    glow: 'rgba(56, 189, 248, 0.34)',
    line: '#bae6fd',
  },
  crm: {
    top: '#a3e635',
    left: '#3f6212',
    right: '#065f46',
    glow: 'rgba(163, 230, 53, 0.3)',
    line: '#d9f99d',
  },
  cloud: {
    top: '#22d3ee',
    left: '#0e7490',
    right: '#164e63',
    glow: 'rgba(34, 211, 238, 0.3)',
    line: '#a5f3fc',
  },
  design: {
    top: '#fbbf24',
    left: '#b45309',
    right: '#78350f',
    glow: 'rgba(251, 191, 36, 0.28)',
    line: '#fde68a',
  },
};

function getDomainForKind(kind: Expertise3DIconKey): Expertise3DDomainKey {
  if (
    kind === 'web' ||
    kind === 'site-vitrine' ||
    kind === 'site-ecommerce' ||
    kind === 'refonte-site' ||
    kind === 'laravel-app' ||
    kind === 'wordpress-site' ||
    kind === 'multilingue-site'
  ) {
    return 'web';
  }
  if (
    kind === 'marketing' ||
    kind === 'google-ads' ||
    kind === 'meta-ads' ||
    kind === 'linkedin-tiktok-ads' ||
    kind === 'seo-naturel' ||
    kind === 'conseil-strategie'
  ) {
    return 'marketing';
  }
  if (
    kind === 'mobile' ||
    kind === 'flutter-app' ||
    kind === 'evenement-congres' ||
    kind === 'livraison-logistique'
  ) {
    return 'mobile';
  }
  if (
    kind === 'crm' ||
    kind === 'crm-sur-mesure' ||
    kind === 'logiciel-facturation' ||
    kind === 'automatisation-ia' ||
    kind === 'data-bi'
  ) {
    return 'crm';
  }
  if (
    kind === 'cloud' ||
    kind === 'hebergement-cloud' ||
    kind === 'domaines-ma' ||
    kind === 'messagerie-pro' ||
    kind === 'maintenance-web' ||
    kind === 'securite-0908'
  ) {
    return 'cloud';
  }
  return 'design';
}

export function Expertise3DIcon({
  kind,
  size = 'sm',
  className = '',
}: Expertise3DIconProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const domain = getDomainForKind(kind);
  const palette = ACCENT_PALETTE[domain];
  const px = size === 'lg' ? 68 : 48;

  return (
    <span
      className={`alc-3d-icon-stage alc-3d-icon-stage--${size} alc-3d-icon-stage--${domain}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="alc-3d-svg"
      >
        <defs>
          <linearGradient id={`${uid}-base-top`} x1="12" y1="36" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16284c" />
            <stop offset="100%" stopColor="#091228" />
          </linearGradient>
          <linearGradient id={`${uid}-accent-top`} x1="16" y1="8" x2="48" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.top} />
            <stop offset="100%" stopColor={palette.right} />
          </linearGradient>
          <linearGradient id={`${uid}-metal-side`} x1="12" y1="18" x2="48" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="100%" stopColor="#0b1730" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.glow} />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* Ambient floor aura */}
        <ellipse cx="32" cy="51" rx="22" ry="7" fill={`url(#${uid}-glow)`} />

        {/* Architectural isometric plinth */}
        <polygon
          points="32,37 54,46 32,55 10,46"
          fill={`url(#${uid}-base-top)`}
          stroke={palette.line}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <polygon
          points="10,46 32,55 32,59 10,50"
          fill="#071022"
          stroke="#1e293b"
          strokeWidth="0.7"
        />
        <polygon
          points="54,46 32,55 32,59 54,50"
          fill="#0d1b36"
          stroke="#1e293b"
          strokeWidth="0.7"
        />

        {/* 3D Isometric Sculpture per domain / specialty */}
        {render3DGeometry(kind, uid, palette)}
      </svg>
    </span>
  );
}

function render3DGeometry(
  kind: Expertise3DIconKey,
  uid: string,
  p: { top: string; left: string; right: string; line: string }
) {
  switch (kind) {
    /* 1. WEB & STACK */
    case 'web':
    case 'site-vitrine':
      return (
        <g>
          {/* Floating 3D browser slab */}
          <polygon points="15,17 45,9 49,33 19,41" fill="#0d1d3a" stroke={p.line} strokeOpacity="0.6" strokeWidth="1" />
          <polygon points="15,17 45,9 49,14 19,22" fill={`url(#${uid}-accent-top)`} />
          <polygon points="19,41 49,33 52,36 22,44" fill={p.right} opacity="0.85" />
          <polygon points="22,25 42,20 43,23 23,28" fill="#e2e8f0" opacity="0.85" />
          <polygon points="23,31 35,28 36,30 24,33" fill={p.top} />
          <circle cx="20.5" cy="18.2" r="1.2" fill="#030714" />
          <circle cx="24" cy="17.3" r="1.2" fill="#030714" />
        </g>
      );

    case 'site-ecommerce':
      return (
        <g>
          {/* 3D isometric shopping package / bag prism */}
          <polygon points="32,14 48,21 32,28 16,21" fill={`url(#${uid}-accent-top)`} stroke={p.line} strokeWidth="0.8" />
          <polygon points="16,21 32,28 32,45 16,38" fill={p.left} stroke={p.line} strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="48,21 32,28 32,45 48,38" fill={p.right} stroke={p.line} strokeOpacity="0.5" strokeWidth="0.8" />
          <path d="M25,18 C25,10 39,10 39,18" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" fill="none" />
          <polygon points="24,31 28,33 28,38 24,36" fill="#f8fafc" opacity="0.85" />
        </g>
      );

    case 'refonte-site':
      return (
        <g>
          {/* Two overlapping rotated 3D planes showing upgrade/transformation */}
          <polygon points="14,22 36,15 36,36 14,43" fill="#0f203f" stroke="#64748b" strokeWidth="1" />
          <polygon points="24,15 48,8 48,30 24,37" fill={`url(#${uid}-metal-side)`} stroke={p.top} strokeWidth="1.2" />
          <polygon points="24,15 48,8 48,13 24,20" fill={`url(#${uid}-accent-top)`} />
          <path d="M29,28 L36,23 L36,26 L43,24 L37,30 L37,27 Z" fill={p.top} />
        </g>
      );

    case 'laravel-app':
      return (
        <g>
          {/* Stacked 3D hexagonal/cubic framework modules */}
          <polygon points="25,10 35,14 25,18 15,14" fill={p.top} />
          <polygon points="15,14 25,18 25,31 15,27" fill={p.left} />
          <polygon points="35,14 25,18 25,31 35,27" fill={p.right} />
          <polygon points="39,18 49,22 39,26 29,22" fill="#34d399" />
          <polygon points="29,22 39,26 39,39 29,35" fill="#047857" />
          <polygon points="49,22 39,26 39,39 49,35" fill="#065f46" />
          <polygon points="32,29 42,33 32,37 22,33" fill={p.line} opacity="0.9" />
          <polygon points="22,33 32,37 32,45 22,41" fill={p.left} />
          <polygon points="42,33 32,37 32,45 42,41" fill={p.right} />
        </g>
      );

    case 'wordpress-site':
      return (
        <g>
          {/* 3D modular CMS blocks */}
          <polygon points="32,11 49,18 32,25 15,18" fill={`url(#${uid}-accent-top)`} stroke={p.line} strokeWidth="0.9" />
          <polygon points="15,18 32,25 32,43 15,36" fill="#0f2544" stroke={p.top} strokeOpacity="0.6" strokeWidth="0.9" />
          <polygon points="49,18 32,25 32,43 49,36" fill="#0a1932" stroke={p.line} strokeOpacity="0.4" strokeWidth="0.9" />
          <polygon points="21,25 29,28 29,37 21,34" fill={p.top} opacity="0.85" />
          <polygon points="35,28 44,24 44,33 35,37" fill="#e2e8f0" opacity="0.75" />
        </g>
      );

    case 'multilingue-site':
      return (
        <g>
          {/* 3D floating language cards / tri-plane sphere */}
          <polygon points="14,19 30,13 30,29 14,35" fill={p.left} stroke={p.line} strokeWidth="0.9" />
          <polygon points="24,14 40,8 40,24 24,30" fill={p.right} stroke={p.line} strokeWidth="0.9" />
          <polygon points="34,19 50,13 50,29 34,35" fill={`url(#${uid}-accent-top)`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />
          <line x1="18" y1="23" x2="26" y2="20" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="28" y1="18" x2="36" y2="15" stroke="#f8fafc" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="38" y1="23" x2="46" y2="20" stroke="#030714" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    /* 2. MARKETING & ADS */
    case 'marketing':
    case 'google-ads':
      return (
        <g>
          {/* 3D beacon megaphone / search target pyramid */}
          <polygon points="32,9 46,24 32,31 18,24" fill={`url(#${uid}-accent-top)`} stroke={p.line} strokeWidth="1" />
          <polygon points="18,24 32,31 32,44 18,36" fill={p.left} />
          <polygon points="46,24 32,31 32,44 46,36" fill={p.right} />
          <polygon points="32,14 39,21 32,25 25,21" fill="#ffffff" opacity="0.9" />
          <line x1="32" y1="4" x2="32" y2="9" stroke={p.top} strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="13" x2="44" y2="16" stroke={p.top} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="13" x2="20" y2="16" stroke={p.top} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 'meta-ads':
      return (
        <g>
          {/* 3D stacked social feed cubes */}
          <polygon points="24,13 38,18 24,24 10,18" fill={p.top} />
          <polygon points="10,18 24,24 24,38 10,32" fill={p.left} />
          <polygon points="38,18 24,24 24,38 38,32" fill={p.right} />
          <polygon points="38,20 52,25 38,31 24,25" fill="#5eead4" />
          <polygon points="24,25 38,31 38,45 24,39" fill="#0f766e" />
          <polygon points="52,25 38,31 38,45 52,39" fill="#134e4a" />
          <circle cx="38" cy="25" r="2.2" fill="#030714" />
        </g>
      );

    case 'linkedin-tiktok-ads':
      return (
        <g>
          {/* 3D B2B + Short-Video dual crystal */}
          <polygon points="17,15 31,10 31,37 17,42" fill="#0f2942" stroke={p.top} strokeWidth="1" />
          <polygon points="33,13 48,18 48,42 33,37" fill={`url(#${uid}-accent-top)`} stroke={p.line} strokeWidth="0.9" />
          <polygon points="37,22 44,26 37,31" fill="#030714" />
          <rect x="20" y="19" width="7" height="3" rx="1" transform="skewY(-18)" fill={p.line} />
          <rect x="20" y="25" width="7" height="8" rx="1" transform="skewY(-18)" fill={p.top} />
        </g>
      );

    case 'seo-naturel':
      return (
        <g>
          {/* 3D ascending ranking podium */}
          <polygon points="14,31 23,27 23,41 14,45" fill="#0f766e" />
          <polygon points="14,31 23,27 29,30 20,34" fill="#5eead4" />
          <polygon points="25,24 34,20 34,41 25,45" fill="#0d9488" />
          <polygon points="25,24 34,20 40,23 31,27" fill="#2dd4bf" />
          <polygon points="36,14 45,10 45,41 36,45" fill={`url(#${uid}-accent-top)`} stroke={p.line} strokeWidth="0.8" />
          <polygon points="36,14 45,10 51,13 42,17" fill="#ccfbf1" />
          <path d="M16,24 L30,17 L41,9" stroke="#f8fafc" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="41" cy="9" r="2.2" fill="#00ff41" />
        </g>
      );

    case 'conseil-strategie':
      return (
        <g>
          {/* 3D strategic compass diamond */}
          <polygon points="32,8 50,24 32,40 14,24" fill="#0b1d38" stroke={p.top} strokeWidth="1.2" />
          <polygon points="32,12 45,24 32,36 19,24" fill={`url(#${uid}-accent-top)`} opacity="0.28" />
          <polygon points="32,14 36,24 32,26 28,24" fill="#f8fafc" />
          <polygon points="32,34 36,24 32,26 28,24" fill={p.top} />
          <circle cx="32" cy="24" r="2" fill="#030714" />
        </g>
      );

    /* 3. APPLICATIONS MOBILES */
    case 'mobile':
    case 'flutter-app':
      return (
        <g>
          {/* 3D isometric smartphone monolith */}
          <polygon points="21,11 40,6 45,38 26,43" fill="#0b1d3a" stroke={p.top} strokeWidth="1.2" />
          <polygon points="40,6 44,8 49,40 45,38" fill={p.right} />
          <polygon points="24,14 38,10 42,35 28,39" fill={`url(#${uid}-accent-top)`} opacity="0.92" />
          <polygon points="28,20 36,18 37,24 29,26" fill="#f8fafc" opacity="0.9" />
          <polygon points="29,29 37,27 38,31 30,33" fill="#030714" opacity="0.6" />
        </g>
      );

    case 'evenement-congres':
      return (
        <g>
          {/* 3D isometric VIP pass & QR stage */}
          <polygon points="18,14 44,10 46,37 20,41" fill="#0f2242" stroke={p.line} strokeWidth="1" />
          <polygon points="28,8 34,7 35,12 29,13" fill={p.top} />
          <polygon points="22,19 31,18 32,26 23,27" fill={p.top} />
          <polygon points="34,18 42,17 42,20 34,21" fill="#e2e8f0" />
          <polygon points="34,23 42,22 42,25 34,26" fill={p.line} opacity="0.8" />
          <polygon points="23,31 42,28 42,32 23,35" fill="#0284c7" />
        </g>
      );

    case 'livraison-logistique':
      return (
        <g>
          {/* 3D parcel cube + route pin */}
          <polygon points="30,17 45,23 30,29 15,23" fill={p.top} />
          <polygon points="15,23 30,29 30,43 15,37" fill={p.left} />
          <polygon points="45,23 30,29 30,43 45,37" fill={p.right} />
          <polygon points="26,18 34,21 30,23 22,20" fill="#f8fafc" opacity="0.85" />
          <path d="M44,10 C48,10 50,14 47,18 L44,22 L41,18 C38,14 40,10 44,10 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
          <circle cx="44" cy="14" r="1.5" fill="#030714" />
        </g>
      );

    /* 4. CRM & SOLUTIONS MÉTIERS */
    case 'crm':
    case 'crm-sur-mesure':
      return (
        <g>
          {/* 3D multi-layered CRM pipeline slabs */}
          <polygon points="32,27 49,33 32,39 15,33" fill="#365314" stroke={p.line} strokeWidth="0.8" />
          <polygon points="32,19 49,25 32,31 15,25" fill="#4d7c0f" stroke={p.line} strokeWidth="0.9" />
          <polygon points="32,11 49,17 32,23 15,17" fill={`url(#${uid}-accent-top)`} stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
          <circle cx="32" cy="17" r="2.2" fill="#030714" />
        </g>
      );

    case 'logiciel-facturation':
      return (
        <g>
          {/* 3D ledger / invoice prism with verified stamp */}
          <polygon points="19,12 41,7 45,35 23,40" fill="#0e203c" stroke={p.top} strokeWidth="1.1" />
          <polygon points="41,7 45,9 49,37 45,35" fill={p.right} />
          <line x1="25" y1="18" x2="38" y2="15" stroke={p.top} strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="24" x2="39" y2="21" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="27" y1="29" x2="35" y2="27" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="40" cy="31" r="5" fill={p.top} stroke="#030714" strokeWidth="1" />
          <path d="M38,31 L39.6,32.6 L42.5,29.5" stroke="#030714" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'automatisation-ia':
      return (
        <g>
          {/* 3D geometric neural core octahedron + orbital nodes */}
          <polygon points="32,9 44,24 32,30" fill={p.top} />
          <polygon points="32,9 20,24 32,30" fill={p.line} />
          <polygon points="32,41 44,24 32,30" fill={p.right} />
          <polygon points="32,41 20,24 32,30" fill={p.left} />
          <circle cx="15" cy="16" r="2.4" fill={p.top} />
          <circle cx="49" cy="16" r="2.4" fill={p.top} />
          <line x1="17" y1="17" x2="23" y2="22" stroke={p.line} strokeWidth="1.2" />
          <line x1="47" y1="17" x2="41" y2="22" stroke={p.line} strokeWidth="1.2" />
        </g>
      );

    case 'data-bi':
      return (
        <g>
          {/* 3D dashboard screen + floating isometric metric block */}
          <polygon points="15,17 44,10 47,33 18,40" fill="#0d1d38" stroke={p.top} strokeWidth="1" />
          <polygon points="21,34 25,33 25,26 21,27" fill="#65a30d" />
          <polygon points="28,32 32,31 32,20 28,21" fill="#a3e635" />
          <polygon points="35,30 39,29 39,16 35,17" fill="#ecfccb" />
          <polyline points="21,23 29,18 38,14" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
      );

    /* 5. HÉBERGEMENT & INFOGÉRANCE */
    case 'cloud':
    case 'hebergement-cloud':
      return (
        <g>
          {/* 3D server rack monolith */}
          <polygon points="32,10 47,16 32,22 17,16" fill={`url(#${uid}-accent-top)`} stroke={p.line} strokeWidth="0.9" />
          <polygon points="17,16 32,22 32,42 17,36" fill="#0c203d" stroke={p.top} strokeOpacity="0.6" strokeWidth="0.9" />
          <polygon points="47,16 32,22 32,42 47,36" fill="#09162d" stroke={p.line} strokeOpacity="0.4" strokeWidth="0.9" />
          <line x1="20" y1="22" x2="29" y2="26" stroke={p.top} strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="28" x2="29" y2="32" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="34" x2="29" y2="38" stroke={p.top} strokeWidth="2" strokeLinecap="round" />
          <circle cx="41" cy="24" r="1.4" fill="#00ff41" />
          <circle cx="41" cy="30" r="1.4" fill="#22d3ee" />
        </g>
      );

    case 'domaines-ma':
      return (
        <g>
          {/* 3D architectural DNS domain plaque */}
          <polygon points="14,19 46,12 50,31 18,38" fill="#0d203e" stroke={p.top} strokeWidth="1.2" />
          <polygon points="14,19 46,12 47,17 15,24" fill={`url(#${uid}-accent-top)`} />
          <text
            x="32"
            y="30"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="11"
            fontWeight="800"
            fontFamily="Inter, system-ui, sans-serif"
            transform="rotate(-12 32 28)"
          >
            .MA
          </text>
        </g>
      );

    case 'messagerie-pro':
      return (
        <g>
          {/* 3D floating encrypted envelope prism */}
          <polygon points="15,18 45,11 49,33 19,40" fill="#0d2240" stroke={p.top} strokeWidth="1.1" />
          <polygon points="15,18 45,11 32,26" fill={`url(#${uid}-accent-top)`} opacity="0.92" />
          <polyline points="15,18 32,26 45,11" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.1" fill="none" />
        </g>
      );

    case 'maintenance-web':
      return (
        <g>
          {/* 3D precision gear cube */}
          <polygon points="32,12 46,19 46,35 32,42 18,35 18,19" fill="#0d1f3c" stroke={p.top} strokeWidth="1.2" />
          <circle cx="32" cy="27" r="7" stroke={p.top} strokeWidth="2.5" strokeDasharray="3.5 2.5" fill="none" />
          <circle cx="32" cy="27" r="3" fill={p.line} />
        </g>
      );

    case 'securite-0908':
      return (
        <g>
          {/* 3D armored compliance shield */}
          <polygon points="32,9 46,14 44,31 32,42 20,31 18,14" fill="#0c1f3a" stroke={p.top} strokeWidth="1.3" />
          <polygon points="32,12 43,16 41,29 32,38" fill={`url(#${uid}-accent-top)`} opacity="0.35" />
          <rect x="27" y="23" width="10" height="8" rx="1.5" fill={p.top} />
          <path d="M29,23 V20 C29,18 35,18 35,20 V23" stroke="#f8fafc" strokeWidth="1.7" fill="none" />
        </g>
      );

    /* 6. DESIGN & VIDÉO */
    case 'design':
    case 'identite-visuelle':
      return (
        <g>
          {/* 3D sculpted brand monogram diamond prism */}
          <polygon points="32,8 48,22 32,42 16,22" fill="#18223d" stroke={p.top} strokeWidth="1.2" />
          <polygon points="32,8 48,22 32,25" fill="#fbbf24" />
          <polygon points="32,8 16,22 32,25" fill="#fde68a" />
          <polygon points="32,42 48,22 32,25" fill="#b45309" />
          <polygon points="32,42 16,22 32,25" fill="#d97706" />
        </g>
      );

    case 'ui-ux-design':
      return (
        <g>
          {/* 3D exploded UI wireframe layers */}
          <polygon points="32,25 49,31 32,37 15,31" fill="#451a03" stroke={p.line} strokeOpacity="0.6" strokeWidth="0.9" />
          <polygon points="32,18 49,24 32,30 15,24" fill="#92400e" stroke={p.top} strokeWidth="0.9" />
          <polygon points="32,10 49,16 32,22 15,16" fill={`url(#${uid}-accent-top)`} stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
          <polygon points="27,15 37,15 32,18" fill="#030714" opacity="0.7" />
        </g>
      );

    case 'video-motion':
      return (
        <g>
          {/* 3D cinema slate / play prism */}
          <polygon points="16,15 44,10 48,34 20,39" fill="#1b1b2f" stroke={p.top} strokeWidth="1.2" />
          <polygon points="44,10 48,12 52,36 48,34" fill={p.right} />
          <polygon points="28,19 39,23 29,30" fill={`url(#${uid}-accent-top)`} stroke="#ffffff" strokeWidth="0.8" />
        </g>
      );
  }
}
