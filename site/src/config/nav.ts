export const nav = [
  { key: 'home', href: '#top' },
  { key: 'services', href: '#services' },
  { key: 'pricing', href: '#pricing' },
  { key: 'story', href: '#story' },
  { key: 'contact', href: '#contact' },
] as const;

// Future routes; switch nav hrefs to these once each page is built.
export const plannedRoutes = [
  '/services/',
  '/saree-dry-cleaning-aligarh/',
  '/bridal-wear-dry-cleaning-aligarh/',
  '/suit-dry-cleaning-aligarh/',
  '/pricing/',
  '/about/',
  '/contact/',
] as const;

export const liveRoutes = ['/'] as const; // each route is published in every enabled language
