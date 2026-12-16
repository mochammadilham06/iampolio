import mockWorks from '@/mock/works.json';
import mockExperience from '@/mock/experience.json';

export interface ProjectImpactMetric {
  label: string;
  value: string;
}

export interface EnrichedProject {
  id: string;
  title: string;
  role: string;
  category: string;
  featured: boolean;
  year: string;
  problem: string;
  description: string;
  architecture: string;
  keyChallenges: string[];
  outcome: string;
  impactMetrics: ProjectImpactMetric[];
  tags: string[];
  link?: string;
  repo?: string;
  image: string;
  images: string[];
  monogram: string;
  slug: string;
}

/**
 * Local fallback data that mimics the API response shape,
 * used when the API is not configured or unreachable.
 */
export const MOCK_WORKS_RESPONSE = {
  myportfolio_portfolio: mockWorks,
};

export const MOCK_EXPERIENCE_RESPONSE = {
  myportfolio_experience: mockExperience,
};

/**
 * Local screenshots for the showcase projects, keyed by project title.
 * These always win over API/Firebase images so the home showcase looks great
 * regardless of the data source.
 */
const LOCAL_SCREENSHOTS: Record<string, string[]> = {
  'ML Ops Telkomsel': ['/img/mlops-login.png', '/img/mlops-dashboard.png'],
  'Qlola Cash Management': ['/img/qlola-login.png', '/img/qlola-dashboard.png'],
  'IFG Life Corporate Website': ['/img/ifg-login.png', '/img/ifg-dashboard.png'],
};

/**
 * Resolve the two screenshots for a project:
 * 1. Local screenshots (by title) take priority,
 * 2. otherwise use the API `images` array if not blocked,
 * 3. otherwise fall back to empty string for schematic rendering.
 */
export const resolveProjectImages = (item: any): string[] => {
  const local = LOCAL_SCREENSHOTS[item?.title];
  if (local) return local;

  const isBlockedRemote = (url?: string) =>
    !url || url.includes('firebasestorage.googleapis.com');

  if (Array.isArray(item?.images) && item.images.length >= 2 && !isBlockedRemote(item.images[0])) {
    return item.images.slice(0, 2);
  }
  const single = item?.image || '';
  if (isBlockedRemote(single)) {
    return ['', ''];
  }
  return [single, single];
};

const getMonogram = (title: string): string => {
  return title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
};

/**
 * Enriched canonical metadata for projects, ensuring data consistency
 * whether served via remote API or local mock fallback.
 */
export const PROJECT_DETAILS_MAP: Record<string, (typeof mockWorks)[0]> = mockWorks.reduce(
  (acc, p) => {
    acc[p.title] = p;
    return acc;
  },
  {} as Record<string, (typeof mockWorks)[0]>
);

/**
 * Enriches a raw project object (from API or mock) with full architectural metadata.
 */
export const enrichProject = (item: any, idx = 0): EnrichedProject => {
  const meta = PROJECT_DETAILS_MAP[item?.title] || {};
  const images = resolveProjectImages(item);
  const title = item?.title || meta.title || 'Untitled Project';

  return {
    id: item?.id || meta.id || `proj-${idx}`,
    title,
    role: meta.role || item?.role || 'Software Engineer',
    category: meta.category || item?.category || 'Web Platforms',
    featured: meta.featured !== undefined ? meta.featured : Boolean(item?.featured),
    year: meta.year || (item?.year ? String(item.year).split('-')[0] : '2024'),
    problem: meta.problem || item?.problem || item?.description || '',
    description: meta.problem || item?.problem || item?.description || '',
    architecture: meta.architecture || item?.architecture || item?.description || '',
    keyChallenges: meta.keyChallenges || item?.keyChallenges || [
      'Ensuring high-availability system uptime',
      'Optimizing client rendering performance',
    ],
    outcome: meta.outcome || item?.outcome || item?.description || '',
    impactMetrics: meta.impactMetrics || item?.impactMetrics || [
      { label: 'Status', value: 'Production' },
    ],
    tags: meta.tags || item?.tags || ['TypeScript', 'Software Engineering'],
    link: meta.link || item?.link || undefined,
    repo: meta.repo || item?.repo || undefined,
    image: images[0] || '',
    images,
    monogram: getMonogram(title),
    slug: String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  };
};
