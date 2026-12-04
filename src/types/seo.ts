import type { Locale } from '../config/site';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type JsonLdNode = Record<string, unknown>;

export interface PageSeoProps {
  title: string;
  description: string;
  canonicalPath: string;
  locale?: Locale;
  frPath?: string;
  arPath?: string;
  enPath?: string;
  ogType?: 'website' | 'article';
  pageType?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'Blog';
  keywords?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  schemas?: JsonLdNode[];
}

export interface RouteMetaEntry {
  path: string;
  arPath: string;
  enPath: string;
  title: string;
  description: string;
  keywords?: string;
  arTitle: string;
  arDescription: string;
  arKeywords?: string;
  enTitle: string;
  enDescription: string;
  enKeywords?: string;
  priority: number;
  changefreq: 'weekly' | 'monthly';
  inSitemap: boolean;
}
