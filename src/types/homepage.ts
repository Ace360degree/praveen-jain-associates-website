export interface HeroHomepageContent {
  badge: string;
  heading: string;
  highlightedText: string;
  description: string;
  bulletPoints: string[];
  trustMetrics: Array<{ value: string; label: string }>;
  primaryCtaLabel: string;
  primaryCtaTarget: string;
  whatsappCtaLabel: string;
  whatsappTarget: string;
  servicesCtaLabel: string;
  servicesTarget: string;
  imageRef: string;
  imageAlt: string;
  videoUrl: string;
}

export interface HomepageServiceGroup {
  id: string;
  title: string;
  description: string;
  benefit: string;
  links: Array<{ label: string; href: string }>;
  cta: string;
}

export interface HomepagePackage {
  name: string;
  description: string;
  benefits: string[];
  ctaText: string;
  ctaTarget: string;
}

export type HomepagePackageItem = HomepagePackage | string;

export interface HomepageDataByType {
  hero: HeroHomepageContent;
  coreServices: { heading: string; groups: HomepageServiceGroup[] };
  businessPackages: { heading: string; description: string; packages: HomepagePackageItem[] };
  whyChooseUs: {
    heading: string;
    description: string;
    reasons: Array<{ title: string; detail: string }>;
    closingStatement: string;
  };
  aboutSnapshot: {
    imageRef: string;
    imageAlt: string;
    heading: string;
    description: string;
    linkLabel: string;
    linkTarget: string;
  };
  freeTools: {
    heading: string;
    description: string;
    tools: Array<{ title: string; href: string }>;
  };
  reviews: {
    rating: number;
    ctaText: string;
    ctaTarget: string;
    reviews: Array<{ text: string; author: string; badge: string }>;
  };
  consultationCTA: { heading: string; description: string; ctaLabel: string };
  finalCTA: { heading: string; description: string; ctaLabel: string };
}

export type HomepageSectionType = keyof HomepageDataByType;

export type CMSHomepageSection = {
  [Type in HomepageSectionType]: {
    id: string;
    type: Type;
    data: HomepageDataByType[Type];
    visibility?: boolean;
    order?: number;
  }
}[HomepageSectionType];

export interface CMSHomepage {
  id: number | string;
  title: string;
  slug: 'homepage';
  meta_title?: string;
  meta_description?: string;
  status: 'published';
  template: string;
  blocks_json: CMSHomepageSection[];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const isNonEmptyText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isText = (value: unknown): value is string => typeof value === 'string';

const isSafeTarget = (value: unknown): value is string => {
  if (!isText(value)) return false;
  if (value === '') return true;
  if (value.startsWith('//')) return false;
  if (value.startsWith('/') || value.startsWith('#')) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
};

const isSafeVideo = (value: unknown): value is string => {
  if (!isText(value) || value === '') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      ['www.youtube.com', 'youtube.com', 'www.youtube-nocookie.com', 'youtu.be'].includes(url.hostname) &&
      !url.username &&
      !url.password;
  } catch {
    return false;
  }
};

const isTextArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(isText);

const isValidSectionData = (type: HomepageSectionType, value: unknown): value is HomepageDataByType[HomepageSectionType] => {
  if (!isRecord(value)) return false;
  switch (type) {
    case 'hero':
      return ['badge', 'heading', 'highlightedText', 'description', 'primaryCtaLabel', 'whatsappCtaLabel', 'servicesCtaLabel', 'imageAlt'].every((key) => isNonEmptyText(value[key])) &&
        isText(value.imageRef) &&
        isSafeTarget(value.primaryCtaTarget) &&
        isSafeTarget(value.whatsappTarget) &&
        isSafeTarget(value.servicesTarget) &&
        (value.imageRef === '' || isSafeTarget(value.imageRef)) &&
        isSafeVideo(value.videoUrl) &&
        isTextArray(value.bulletPoints) &&
        Array.isArray(value.trustMetrics) &&
        value.trustMetrics.every((metric) => isRecord(metric) && isNonEmptyText(metric.value) && isNonEmptyText(metric.label));
    case 'coreServices':
      return isNonEmptyText(value.heading) &&
        Array.isArray(value.groups) &&
        value.groups.every((group) => isRecord(group) &&
          isNonEmptyText(group.id) &&
          isNonEmptyText(group.title) &&
          isNonEmptyText(group.description) &&
          isNonEmptyText(group.benefit) &&
          isNonEmptyText(group.cta) &&
          Array.isArray(group.links) &&
          group.links.every((link) => isRecord(link) && isNonEmptyText(link.label) && isSafeTarget(link.href)));
    case 'businessPackages':
      return isNonEmptyText(value.heading) &&
        isNonEmptyText(value.description) &&
        Array.isArray(value.packages) &&
        value.packages.every((item) => isNonEmptyText(item) ||
          (isRecord(item) &&
            isNonEmptyText(item.name) &&
            isNonEmptyText(item.description) &&
            isTextArray(item.benefits) &&
            isNonEmptyText(item.ctaText) &&
            isSafeTarget(item.ctaTarget)));
    case 'whyChooseUs':
      return isNonEmptyText(value.heading) &&
        isNonEmptyText(value.description) &&
        isNonEmptyText(value.closingStatement) &&
        Array.isArray(value.reasons) &&
        value.reasons.every((reason) => isRecord(reason) && isNonEmptyText(reason.title) && isNonEmptyText(reason.detail));
    case 'aboutSnapshot':
      return isSafeTarget(value.imageRef) &&
        isNonEmptyText(value.imageAlt) &&
        isNonEmptyText(value.heading) &&
        isNonEmptyText(value.description) &&
        isNonEmptyText(value.linkLabel) &&
        isSafeTarget(value.linkTarget);
    case 'freeTools':
      return isNonEmptyText(value.heading) &&
        isNonEmptyText(value.description) &&
        Array.isArray(value.tools) &&
        value.tools.every((tool) => isRecord(tool) && isNonEmptyText(tool.title) && isSafeTarget(tool.href));
    case 'reviews':
      return typeof value.rating === 'number' &&
        Number.isFinite(value.rating) &&
        value.rating >= 0 &&
        value.rating <= 5 &&
        isNonEmptyText(value.ctaText) &&
        isSafeTarget(value.ctaTarget) &&
        Array.isArray(value.reviews) &&
        value.reviews.every((review) => isRecord(review) && isNonEmptyText(review.text) && isNonEmptyText(review.author) && isNonEmptyText(review.badge));
    case 'consultationCTA':
    case 'finalCTA':
      return isNonEmptyText(value.heading) && isNonEmptyText(value.description) && isNonEmptyText(value.ctaLabel);
  }
};

export const isValidCMSHomepage = (page: unknown): page is CMSHomepage => {
  if (!isRecord(page) ||
    (typeof page.id !== 'string' && typeof page.id !== 'number') ||
    page.slug !== 'homepage' ||
    page.status !== 'published' ||
    !isNonEmptyText(page.title) ||
    !isText(page.template) ||
    (page.meta_title !== undefined && !isText(page.meta_title)) ||
    (page.meta_description !== undefined && !isText(page.meta_description)) ||
    !Array.isArray(page.blocks_json) ||
    page.blocks_json.length !== 9) {
    return false;
  }

  const seen = new Set<string>();
  const ids = new Set<string>();
  const orders = new Set<number>();
  const validBlocks = page.blocks_json.every((block, index) => {
    if (!isRecord(block) ||
      typeof block.id !== 'string' ||
      block.id.trim() === '' ||
      typeof block.type !== 'string' ||
      !['hero', 'coreServices', 'businessPackages', 'whyChooseUs', 'aboutSnapshot', 'freeTools', 'reviews', 'consultationCTA', 'finalCTA'].includes(block.type) ||
      !isValidSectionData(block.type as HomepageSectionType, block.data) ||
      (block.visibility !== undefined && typeof block.visibility !== 'boolean') ||
      (block.order !== undefined && (typeof block.order !== 'number' || !Number.isFinite(block.order) || block.order < 0)) ||
      seen.has(block.type) ||
      ids.has(block.id)) {
      return false;
    }
    seen.add(block.type);
    ids.add(block.id);
    if (block.order === undefined) block.order = index;
    if (block.visibility === undefined) block.visibility = true;
    if (orders.has(block.order as number)) return false;
    orders.add(block.order as number);
    return true;
  });
  return validBlocks && seen.size === 9;
};
