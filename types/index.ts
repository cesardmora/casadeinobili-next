export type Locale = 'es' | 'en' | 'hr';

export const locales: Locale[] = ['es', 'en', 'hr'];
export const defaultLocale: Locale = 'en';

export interface NavItem {
  label: string;
  href: string;
}

export interface Estate {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  location: string;
  price_per_night: number;
  images: string[];
  features: Record<Locale, string[]>;
  airbnb_url?: string;
  is_featured: boolean;
  created_at: string;
}

export interface ContentPage {
  slug: string;
  title: Record<Locale, string>;
  content: Record<Locale, string>;
  meta_description: Record<Locale, string>;
  updated_at: string;
}

export interface NavStructure {
  logo: {
    main: string;
    superscript: string;
  };
  links: NavItem[];
  langSwitcher: string[];
}
