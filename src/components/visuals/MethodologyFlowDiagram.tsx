import { useEffect, useId, useState } from 'react';
import type { Locale } from '../../config/site';

type FlowNodeId =
  | 'secteurs'
  | 'metiers'
  | 'data'
  | 'technologie'
  | 'conseil-strategique'
  | 'conseil-operationnel'
  | 'produit-fini';

type StrandId = 'secteurs' | 'metiers' | 'data' | 'technologie';
type MilestoneId =
  | 'conseil-strategique'
  | 'conseil-operationnel'
  | 'produit-fini';

interface StrandConfig {
  id: StrandId;
  label: string;
  insight: string;
  topPercentDesktop: number;
  topPercentMobile: number;
  desktopPath: string;
  mobilePath: string;
  staticDesktop: { x: number; y: number };
  staticMobile: { x: number; y: number };
  beginOffset: string;
  duration: string;
  variant: 'amber-dash' | 'slate-dot' | 'slate-solid' | 'neon-glow';
}

interface MilestoneConfig {
  id: MilestoneId;
  labelLine1: string;
  labelLine2: string;
  insight: string;
  labelPlacement: 'below' | 'above';
  cxDesktop: number;
  cyDesktop: number;
  cxMobile: number;
  cyMobile: number;
  alignRight?: boolean;
}

interface DiagramCopy {
  ariaLabel: string;
  defaultTitle: string;
  defaultInsight: string;
  resetLabel: string;
  strands: Record<
    StrandId,
    { label: string; insight: string }
  >;
  milestones: Record<
    MilestoneId,
    { line1: string; line2: string; insight: string }
  >;
}

const DIAGRAM_COPY: Record<Locale, DiagramCopy> = {
  fr: {
    ariaLabel: 'Diagramme dynamique de la méthodologie AssurLeadCom',
    defaultTitle: 'Convergence Méthodologique',
    defaultInsight:
      'Secteurs, Métiers, Data et Technologie convergent en trois jalons vers un dispositif d’acquisition livré clé en main.',
    resetLabel: 'Tout afficher',
    strands: {
      secteurs: {
        label: 'Secteurs',
        insight:
          'Assurance Maroc, santé, immobilier, PME et cabinets : chaque marché dicte une architecture sémantique et géographique dédiée.',
      },
      metiers: {
        label: 'Métiers',
        insight:
          'Courtiers, dirigeants, praticiens et experts : vos arguments terrain structurent des pages pensées pour rassurer et faire appeler.',
      },
      data: {
        label: 'Data',
        insight:
          'Audit de requêtes locales, signaux Google Maps et suivi des demandes qualifiées guident chaque arbitrage de contenu.',
      },
      technologie: {
        label: 'Technologie',
        insight:
          'Rendu statique ultra-rapide, Core Web Vitals optimisés, Schema.org avancé et boutons WhatsApp / appel direct natifs.',
      },
    },
    milestones: {
      'conseil-strategique': {
        line1: 'Conseil',
        line2: 'Stratégique',
        insight:
          'Audit sous 48 h ouvrées, positionnement concurrentiel et ciblage des requêtes à forte intention commerciale.',
      },
      'conseil-operationnel': {
        line1: 'Conseil',
        line2: 'opérationnel',
        insight:
          'Maillage local par ville, structuration des pages offres, balisage JSON-LD et tunnels de prise de rendez-vous.',
      },
      'produit-fini': {
        line1: 'Produit',
        line2: 'fini',
        insight:
          'Un site rapide, indexé sur Google Maroc et orienté génération de leads mesurable livré en 10 à 14 jours ouvrés.',
      },
    },
  },
  ar: {
    ariaLabel: 'مخطط تفاعلي لمنهجية AssurLeadCom',
    defaultTitle: 'تكامل المنهجية',
    defaultInsight:
      'تتقاطع القطاعات والمهن والبيانات والتكنولوجيا عبر ثلاث مراحل لإنتاج منصة رقمية جاهزة لجذب العملاء.',
    resetLabel: 'عرض الكل',
    strands: {
      secteurs: {
        label: 'القطاعات',
        insight:
          'التأمين بالمغرب، الصحة، العقار والمقاولات: كل قطاع يحصل على هيكلة دلالية وجغرافية مخصصة.',
      },
      metiers: {
        label: 'المهن',
        insight:
          'وسطاء التأمين، المسيرون والمهنيون: خبرتكم الميدانية توجه صياغة الصفحات لتحويل الزوار إلى مكالمات.',
      },
      data: {
        label: 'البيانات',
        insight:
          'تحليل كلمات البحث المحلية وإشارات خرائط جوجل وتتبع الطلبات يوجه كل قرار تحريري وتقني.',
      },
      technologie: {
        label: 'التكنولوجيا',
        insight:
          'أداء فائق السرعة، توافق Core Web Vitals، ترميز Schema.org المتقدم وروابط واتساب والاتصال المباشر.',
      },
    },
    milestones: {
      'conseil-strategique': {
        line1: 'استشارة',
        line2: 'استراتيجية',
        insight:
          'تشخيص مجاني خلال 48 ساعة عمل، دراسة المنافسين وتحديد الكلمات المفتاحية ذات القيمة التجارية.',
      },
      'conseil-operationnel': {
        line1: 'توجيه',
        line2: 'تشغيلي',
        insight:
          'هيكلة الصفحات حسب المدن والخدمات، ضبط بيانات Schema.org وتجهيز مسارات حجز المواعيد.',
      },
      'produit-fini': {
        line1: 'المنتج',
        line2: 'النهائي',
        insight:
          'موقع سريع ومؤرشف في جوجل المغرب ومصمم لتوليد العملاء المحتملين خلال 10 إلى 14 يوم عمل.',
      },
    },
  },
  en: {
    ariaLabel: 'Dynamic methodology flow diagram for AssurLeadCom',
    defaultTitle: 'Methodology Convergence',
    defaultInsight:
      'Sectors, Trades, Data, and Technology converge across three milestones into a ready-to-convert acquisition system.',
    resetLabel: 'Show all',
    strands: {
      secteurs: {
        label: 'Sectors',
        insight:
          'Insurance in Morocco, healthcare, real estate, and B2B firms: each industry gets a tailored semantic and local structure.',
      },
      metiers: {
        label: 'Trades',
        insight:
          'Brokers, founders, and specialists: your real-world sales objections shape clear pages designed to drive calls.',
      },
      data: {
        label: 'Data',
        insight:
          'Local search-intent audits, Google Maps signals, and conversion tracking steer every content and layout choice.',
      },
      technologie: {
        label: 'Technology',
        insight:
          'Fast pre-rendered pages, Core Web Vitals tuning, structured Schema.org graphs, and direct WhatsApp / call funnels.',
      },
    },
    milestones: {
      'conseil-strategique': {
        line1: 'Strategic',
        line2: 'Consulting',
        insight:
          '48-hour free audit, competitive positioning, and targeting high-intent commercial keywords across key cities.',
      },
      'conseil-operationnel': {
        line1: 'Operational',
        line2: 'Advisory',
        insight:
          'City-level internal linking, service landing pages, JSON-LD markup, and friction-free lead capture workflows.',
      },
      'produit-fini': {
        line1: 'Finished',
        line2: 'Product',
        insight:
          'A fast website indexed on Google Morocco and engineered for measurable lead generation in 10 to 14 business days.',
      },
    },
  },
};

const DESKTOP_W = 820;
const DESKTOP_H = 270;
const MOBILE_W = 380;
const MOBILE_H = 260;

interface MethodologyFlowDiagramProps {
  locale: Locale;
}

export function MethodologyFlowDiagram({
  locale,
}: MethodologyFlowDiagramProps) {
  const uid = useId().replace(/:/g, '');
  const copy = DIAGRAM_COPY[locale];
  const isRtl = locale === 'ar';

  const [selectedId, setSelectedId] = useState<FlowNodeId | null>(null);
  const [hoveredId, setHoveredId] = useState<FlowNodeId | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const activeId = hoveredId ?? selectedId;

  const strands: StrandConfig[] = [
    {
      id: 'secteurs',
      label: copy.strands.secteurs.label,
      insight: copy.strands.secteurs.insight,
      topPercentDesktop: (148 / DESKTOP_H) * 100,
      topPercentMobile: (146 / MOBILE_H) * 100,
      desktopPath:
        'M 8 148 C 102 108, 206 110, 296 154 C 378 122, 462 122, 524 148 C 566 164, 606 148, 640 122 C 692 108, 742 110, 786 126',
      mobilePath:
        'M 6 146 C 48 112, 92 114, 128 152 C 166 124, 206 124, 234 146 C 254 160, 270 144, 286 122 C 312 108, 336 110, 358 126',
      staticDesktop: { x: 42, y: 133 },
      staticMobile: { x: 24, y: 134 },
      beginOffset: '-0.5s',
      duration: '7.4s',
      variant: 'amber-dash',
    },
    {
      id: 'metiers',
      label: copy.strands.metiers.label,
      insight: copy.strands.metiers.insight,
      topPercentDesktop: (178 / DESKTOP_H) * 100,
      topPercentMobile: (174 / MOBILE_H) * 100,
      desktopPath:
        'M 8 178 C 100 148, 210 142, 296 154 C 374 176, 446 184, 502 126 C 548 80, 594 114, 640 122 C 692 102, 742 106, 786 126',
      mobilePath:
        'M 6 174 C 46 148, 92 142, 128 152 C 164 176, 196 184, 224 126 C 246 82, 266 114, 286 122 C 312 103, 336 107, 358 126',
      staticDesktop: { x: 18, y: 174 },
      staticMobile: { x: 11, y: 171 },
      beginOffset: '-0.1s',
      duration: '8.1s',
      variant: 'slate-dot',
    },
    {
      id: 'data',
      label: copy.strands.data.label,
      insight: copy.strands.data.insight,
      topPercentDesktop: (208 / DESKTOP_H) * 100,
      topPercentMobile: (202 / MOBILE_H) * 100,
      desktopPath:
        'M 8 208 C 110 204, 214 190, 296 154 C 378 118, 456 80, 514 118 C 562 150, 588 188, 640 122 C 692 108, 742 111, 786 126',
      mobilePath:
        'M 6 202 C 50 198, 94 184, 128 152 C 164 120, 200 84, 226 118 C 248 148, 262 182, 286 122 C 312 109, 336 112, 358 126',
      staticDesktop: { x: 58, y: 204 },
      staticMobile: { x: 30, y: 199 },
      beginOffset: '-0.9s',
      duration: '7.1s',
      variant: 'slate-solid',
    },
    {
      id: 'technologie',
      label: copy.strands.technologie.label,
      insight: copy.strands.technologie.insight,
      topPercentDesktop: (238 / DESKTOP_H) * 100,
      topPercentMobile: (230 / MOBILE_H) * 100,
      desktopPath:
        'M 8 238 C 118 242, 224 220, 296 154 C 362 94, 418 42, 488 78 C 542 106, 560 190, 640 122 C 692 105, 742 109, 786 126',
      mobilePath:
        'M 6 230 C 54 234, 98 214, 128 152 C 158 92, 184 44, 216 78 C 240 104, 250 184, 286 122 C 312 106, 336 110, 358 126',
      staticDesktop: { x: 88, y: 236 },
      staticMobile: { x: 44, y: 229 },
      beginOffset: '-1.4s',
      duration: '6.5s',
      variant: 'neon-glow',
    },
  ];

  const milestones: MilestoneConfig[] = [
    {
      id: 'conseil-strategique',
      labelLine1: copy.milestones['conseil-strategique'].line1,
      labelLine2: copy.milestones['conseil-strategique'].line2,
      insight: copy.milestones['conseil-strategique'].insight,
      labelPlacement: 'below',
      cxDesktop: 296,
      cyDesktop: 154,
      cxMobile: 128,
      cyMobile: 152,
    },
    {
      id: 'conseil-operationnel',
      labelLine1: copy.milestones['conseil-operationnel'].line1,
      labelLine2: copy.milestones['conseil-operationnel'].line2,
      insight: copy.milestones['conseil-operationnel'].insight,
      labelPlacement: 'above',
      cxDesktop: 640,
      cyDesktop: 122,
      cxMobile: 286,
      cyMobile: 122,
    },
    {
      id: 'produit-fini',
      labelLine1: copy.milestones['produit-fini'].line1,
      labelLine2: copy.milestones['produit-fini'].line2,
      insight: copy.milestones['produit-fini'].insight,
      labelPlacement: 'below',
      cxDesktop: 786,
      cyDesktop: 126,
      cxMobile: 358,
      cyMobile: 126,
      alignRight: true,
    },
  ];

  const activeStrand = strands.find((s) => s.id === activeId);
  const activeMilestone = milestones.find((m) => m.id === activeId);
  const activeTitle = activeStrand
    ? activeStrand.label
    : activeMilestone
      ? `${activeMilestone.labelLine1} ${activeMilestone.labelLine2}`
      : copy.defaultTitle;
  const activeInsight = activeStrand
    ? activeStrand.insight
    : activeMilestone
      ? activeMilestone.insight
      : copy.defaultInsight;

  const toggleSelect = (id: FlowNodeId) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const renderSvgDiagram = (variant: 'desktop' | 'mobile') => {
    const isMobileSvg = variant === 'mobile';
    const vw = isMobileSvg ? MOBILE_W : DESKTOP_W;
    const vh = isMobileSvg ? MOBILE_H : DESKTOP_H;
    const filterId = `alcFlowGlow-${uid}-${variant}`;
    const nodeGlowId = `alcNodeGlow-${uid}-${variant}`;
    const strandPrefix = `alcStrand-${uid}-${variant}`;

    return (
      <svg
        className={`alc-flow-svg alc-flow-svg--${variant}`}
        viewBox={`0 0 ${vw} ${vh}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id={filterId} x="-15%" y="-30%" width="130%" height="160%">
            <feGaussianBlur stdDeviation="3.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={nodeGlowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {strands.map((strand) => {
          const d = isMobileSvg ? strand.mobilePath : strand.desktopPath;
          const pathId = `${strandPrefix}-${strand.id}`;
          const isStrandHighlighted = activeStrand?.id === strand.id;
          const isDimmed = Boolean(activeStrand && !isStrandHighlighted);

          return (
            <g
              key={strand.id}
              className={`alc-flow-strand alc-flow-strand--${strand.variant}${
                isStrandHighlighted ? ' is-highlighted' : ''
              }${isDimmed ? ' is-dimmed' : ''}`}
            >
              {strand.variant === 'neon-glow' && (
                <path
                  d={d}
                  className="alc-flow-path-aura"
                  filter={`url(#${filterId})`}
                />
              )}
              {strand.variant === 'amber-dash' && (
                <path
                  d={d}
                  className="alc-flow-path-amber-aura"
                  filter={`url(#${filterId})`}
                />
              )}
              <path
                id={pathId}
                d={d}
                className={`alc-flow-path alc-flow-path--${strand.variant}`}
              />

              {/* Moving particle riding the spline */}
              <g className="alc-flow-particle">
                <circle
                  cx={
                    reducedMotion
                      ? isMobileSvg
                        ? strand.staticMobile.x
                        : strand.staticDesktop.x
                      : 0
                  }
                  cy={
                    reducedMotion
                      ? isMobileSvg
                        ? strand.staticMobile.y
                        : strand.staticDesktop.y
                      : 0
                  }
                  r={isMobileSvg ? 6.5 : 8}
                  className="alc-flow-dot-halo"
                >
                  {!reducedMotion && (
                    <animateMotion
                      dur={strand.duration}
                      begin={strand.beginOffset}
                      repeatCount="indefinite"
                      rotate="none"
                    >
                      <mpath href={`#${pathId}`} />
                    </animateMotion>
                  )}
                </circle>
                <circle
                  cx={
                    reducedMotion
                      ? isMobileSvg
                        ? strand.staticMobile.x
                        : strand.staticDesktop.x
                      : 0
                  }
                  cy={
                    reducedMotion
                      ? isMobileSvg
                        ? strand.staticMobile.y
                        : strand.staticDesktop.y
                      : 0
                  }
                  r={isMobileSvg ? 4.4 : 5.5}
                  className="alc-flow-dot-core"
                >
                  {!reducedMotion && (
                    <animateMotion
                      dur={strand.duration}
                      begin={strand.beginOffset}
                      repeatCount="indefinite"
                      rotate="none"
                    >
                      <mpath href={`#${pathId}`} />
                    </animateMotion>
                  )}
                </circle>
              </g>
            </g>
          );
        })}

        {milestones.map((m) => {
          const cx = isMobileSvg ? m.cxMobile : m.cxDesktop;
          const cy = isMobileSvg ? m.cyMobile : m.cyDesktop;
          const isActive = activeMilestone?.id === m.id;
          return (
            <g
              key={m.id}
              className={`alc-flow-milestone-node${isActive ? ' is-active' : ''}`}
              filter={`url(#${nodeGlowId})`}
            >
              <circle
                cx={cx}
                cy={cy}
                r={isMobileSvg ? 9.5 : 12.5}
                className="alc-flow-node-pulse"
              />
              <circle
                cx={cx}
                cy={cy}
                r={isMobileSvg ? 7.2 : 9.4}
                className="alc-flow-node-ring"
              />
              <circle
                cx={cx}
                cy={cy}
                r={isMobileSvg ? 5.6 : 7.4}
                className="alc-flow-node-core"
              />
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div
      className="alc-methode-flow-card"
      role="region"
      aria-label={copy.ariaLabel}
    >
      <div className="alc-flow-stage" dir="ltr">
        {/* Left column: 4 input stream triggers aligned with curve entries */}
        <div className="alc-flow-inputs-col">
          {strands.map((strand) => {
            const isActive = activeId === strand.id;
            return (
              <button
                key={strand.id}
                type="button"
                dir={isRtl ? 'rtl' : 'ltr'}
                aria-pressed={selectedId === strand.id}
                className={`alc-flow-input-btn alc-flow-input-btn--${strand.variant}${
                  isActive ? ' is-active' : ''
                }`}
                style={{
                  ['--top-desktop' as string]: `${strand.topPercentDesktop}%`,
                  ['--top-mobile' as string]: `${strand.topPercentMobile}%`,
                }}
                onClick={() => toggleSelect(strand.id)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') setHoveredId(strand.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch') setHoveredId(null);
                }}
              >
                <span className="alc-flow-input-label">{strand.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right canvas: Desktop + Mobile proportional SVGs + interactive milestone labels */}
        <div className="alc-flow-canvas-wrap">
          {renderSvgDiagram('desktop')}
          {renderSvgDiagram('mobile')}

          {milestones.map((m) => {
            const isActive = activeId === m.id;
            const leftD = `${(m.cxDesktop / DESKTOP_W) * 100}%`;
            const topD = `${(m.cyDesktop / DESKTOP_H) * 100}%`;
            const leftM = `${(m.cxMobile / MOBILE_W) * 100}%`;
            const topM = `${(m.cyMobile / MOBILE_H) * 100}%`;

            return (
              <button
                key={m.id}
                type="button"
                dir={isRtl ? 'rtl' : 'ltr'}
                aria-pressed={selectedId === m.id}
                className={`alc-flow-milestone-btn alc-flow-milestone-btn--${m.labelPlacement}${
                  m.alignRight ? ' is-right-edge' : ''
                }${isActive ? ' is-active' : ''}`}
                style={{
                  ['--left-desktop' as string]: leftD,
                  ['--top-desktop' as string]: topD,
                  ['--left-mobile' as string]: leftM,
                  ['--top-mobile' as string]: topM,
                }}
                onClick={() => toggleSelect(m.id)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') setHoveredId(m.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch') setHoveredId(null);
                }}
              >
                <span className="alc-flow-milestone-dot-hit" aria-hidden="true" />
                <span className="alc-flow-milestone-text">
                  <span>{m.labelLine1}</span>
                  <span>{m.labelLine2}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live contextual caption updating when hovering/clicking any strand or milestone */}
      <div className="alc-flow-insight-bar" aria-live="polite">
        <div className="alc-flow-insight-copy">
          <strong className="alc-flow-insight-title">{activeTitle}</strong>
          <span className="alc-flow-insight-sep" aria-hidden="true">
            ·
          </span>
          <span className="alc-flow-insight-text">{activeInsight}</span>
        </div>
        {selectedId && (
          <button
            type="button"
            className="alc-flow-reset-btn"
            onClick={() => setSelectedId(null)}
          >
            {copy.resetLabel}
          </button>
        )}
      </div>
    </div>
  );
}
