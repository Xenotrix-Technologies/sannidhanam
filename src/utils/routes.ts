import { PageRoute } from '../types';

export const SITE_URL = 'https://www.sannidhanamtraders.in';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  'water-supply': '/water-supply',
  machinery: '/machinery',
  projects: '/projects',
  contact: '/contact',
};

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  breadcrumbName: string;
}

export const ROUTE_SEO: Record<PageRoute, RouteSeoMeta> = {
  home: {
    title:
      'Sannidhanam Traders | Sannidhanam Earth Movers - Water Supply, Skid Machine, Red Soil & JCB Hire',
    description:
      'Sannidhanam Traders & Sannidhanam Earth Movers in Thrissur, Kerala — Construction & Drinking Water Supply tankers, Skid Machine Hire, Bulk Red Soil Supply, JCB/Excavator Rental & Quarry Building Materials. Call +91 9496697937.',
    canonicalUrl: `${SITE_URL}/`,
    breadcrumbName: 'Home',
  },
  about: {
    title: 'About Sannidhanam Traders & Earth Movers | 15+ Years Excellence in Thrissur, Kerala',
    description:
      'Discover 15+ years of trusted heavy machinery rentals, licensed operators, bulk red soil supply, quarry aggregates, and construction & drinking water delivery in Thrissur, Kerala.',
    canonicalUrl: `${SITE_URL}/about`,
    breadcrumbName: 'About Us',
  },
  services: {
    title: 'Services | Red Soil Supply, Excavation, Demolition & Building Materials - Sannidhanam Traders',
    description:
      'Earthmoving, precision excavation, bulk Red Soil Supply for construction & landscaping, M-Sand, P-Sand, crushed aggregates, demolition, and water tanker services in Thrissur.',
    canonicalUrl: `${SITE_URL}/services`,
    breadcrumbName: 'Services',
  },
  'water-supply': {
    title: 'Water Supply Services | Construction & Drinking Water Tankers - Sannidhanam Traders',
    description:
      'Dependable construction water supply for concrete mixing & curing plus clean drinking water tanker delivery for homes, offices, and events by Sannidhanam Traders.',
    canonicalUrl: `${SITE_URL}/water-supply`,
    breadcrumbName: 'Water Supply',
  },
  machinery: {
    title: 'Machinery Fleet | Skid Machine, JCB 3DX, Hitachi Excavators & Tippers - Sannidhanam',
    description:
      'Rent company-owned Skid Machines, JCB 3DX EcoMAX loaders, Hitachi ZX210 heavy & EX70 mini excavators, Komatsu bulldozers, rock breakers, and tippers in Thrissur.',
    canonicalUrl: `${SITE_URL}/machinery`,
    breadcrumbName: 'Machinery Fleet',
  },
  projects: {
    title: 'Projects & Work Gallery | Sannidhanam Earth Movers & Traders, Thrissur',
    description:
      'Explore completed bulk excavation, hillside land clearing, road grading, red soil filling, and materials supply projects across Thrissur and Central Kerala.',
    canonicalUrl: `${SITE_URL}/projects`,
    breadcrumbName: 'Projects',
  },
  contact: {
    title: 'Contact Sannidhanam Traders & Earth Movers | SM Junction, Thrissur (+91 9496697937)',
    description:
      'Contact Sannidhanam Traders & Earth Movers at Moorthys complex, SM Junction, Thrissur for machinery & skid loader hire, water tankers, red soil, or aggregates. Call +91 9496697937.',
    canonicalUrl: `${SITE_URL}/contact`,
    breadcrumbName: 'Contact',
  },
};

const VALID_ROUTES = Object.keys(ROUTE_PATHS) as PageRoute[];

export function getRouteHref(page: PageRoute, sectionId?: string): string {
  const basePath = ROUTE_PATHS[page] || '/';
  return sectionId ? `${basePath}#${sectionId}` : basePath;
}

export function extractTargetSectionId(hash: string): string | undefined {
  if (!hash) return undefined;
  const segments = hash.replace(/^#\/?/, '').split('#').filter(Boolean);
  const last = segments[segments.length - 1];
  if (!last || VALID_ROUTES.includes(last as PageRoute)) {
    return undefined;
  }
  return last;
}

export function resolveRouteFromLocation(
  pathname: string,
  hash = ''
): { page: PageRoute; sectionId?: string; shouldReplaceLegacyHash: boolean } {
  // Support legacy "#/page#section" bookmarks by upgrading them cleanly
  if (hash.startsWith('#/')) {
    const cleaned = hash.replace(/^#\/?/, '');
    const parts = cleaned.split(/[#/]/).filter(Boolean);
    const routeCandidate = parts[0] as PageRoute;
    const sectionId = parts[1];
    if (VALID_ROUTES.includes(routeCandidate)) {
      return {
        page: routeCandidate,
        sectionId,
        shouldReplaceLegacyHash: true,
      };
    }
  }

  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const matched = VALID_ROUTES.find((route) => ROUTE_PATHS[route] === normalizedPath) || 'home';
  const sectionId = hash ? hash.replace(/^#/, '') : undefined;

  return {
    page: matched,
    sectionId: sectionId && !VALID_ROUTES.includes(sectionId as PageRoute) ? sectionId : undefined,
    shouldReplaceLegacyHash: false,
  };
}

/** Handles SPA click interception for real crawlable <a> elements without blocking middle/ctrl-click. */
export function handleSpaLinkClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  page: PageRoute,
  onNavigate: (page: PageRoute, sectionId?: string) => void,
  sectionId?: string,
  afterNavigate?: () => void
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  event.preventDefault();
  onNavigate(page, sectionId);
  afterNavigate?.();
}
