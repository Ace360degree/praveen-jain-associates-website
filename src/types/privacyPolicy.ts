export interface PrivacyPolicyTextList {
  items: string[];
}

export interface PrivacyPolicyContent {
  hero: {
    label: string;
    title: string;
    tagline: string;
    description: string;
  };
  introduction: {
    label: string;
    title: string;
    body: string;
    assurances: string[];
  };
  coverage: {
    label: string;
    title: string;
    points: string[];
  };
  policySections: {
    label: string;
    title: string;
    description: string;
  };
  collection: {
    title: string;
    introduction: string;
    groups: Array<{ title: string; items: string[] }>;
    note: string;
  };
  usage: { title: string; introduction: string; items: string[]; note: string };
  security: { title: string; introduction: string; items: string[]; note: string };
  sharing: { title: string; introduction: string; items: string[]; note: string };
  cookies: { title: string; body: string };
  rights: { title: string; introduction: string; items: string[]; note: string };
  updates: { title: string; body: string };
  finalNote: {
    label: string;
    title: string;
    body: string;
    updatedLabel: string;
    updatedAt: string;
  };
  contact: {
    label: string;
    title: string;
    email: string;
    phone: string;
    description: string;
  };
  testimonials: { rating: string; quotes: string[] };
  seo: { label: string; phrases: string[] };
  callToAction: { title: string; description: string; contactLabel: string; whatsappLabel: string };
}

export interface CMSPrivacyPolicy {
  id: number | string;
  title: string;
  slug: 'privacy-policy';
  meta_title?: string;
  meta_description?: string;
  status: 'published';
  template: 'privacy-policy';
  blocks_json: [{
    id: 'privacy-policy-content';
    type: 'privacyPolicy';
    data: PrivacyPolicyContent;
    visibility?: boolean;
    order?: number;
  }];
}

export const DEFAULT_PRIVACY_POLICY_CONTENT: PrivacyPolicyContent = {
  hero: {
    label: 'Privacy Policy',
    title: 'Privacy Policy - Praveen J & Associates',
    tagline: 'Your Data is Safe with Us',
    description: 'At Praveen J & Associates, we are committed to protecting your personal and financial information with the highest standards of security and confidentiality.'
  },
  introduction: {
    label: 'Introduction',
    title: 'How we handle your information',
    body: 'This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services. By accessing our website, you agree to the terms outlined in this policy.',
    assurances: [
      'Transparent handling of personal and financial data',
      'Use of security controls for sensitive information',
      'No sale or misuse of customer data',
      'Clear communication about how data is used'
    ]
  },
  coverage: {
    label: 'What This Covers',
    title: 'Key privacy themes',
    points: [
      'Personal information security',
      'Secure financial services',
      'Website privacy policy India',
      'Financial services data privacy',
      'Data protection policy India'
    ]
  },
  policySections: {
    label: 'Policy Sections',
    title: 'Everything you need to know',
    description: 'The sections below summarize how we manage the information you share with us.'
  },
  collection: {
    title: 'Information We Collect',
    introduction: 'We may collect the following types of information:',
    groups: [
      { title: 'Personal Information', items: ['Name', 'Phone number', 'Email address'] },
      { title: 'Business & Financial Information', items: ['Business details if shared', 'Financial data required for services'] },
      { title: 'Technical Information', items: ['IP address', 'Browser type', 'Website usage data'] }
    ],
    note: 'We only collect information necessary to provide our services.'
  },
  usage: {
    title: 'How We Use Your Information',
    introduction: 'Your information is used to:',
    items: [
      'Provide tax, GST, and financial services',
      'Respond to queries and consultations',
      'Improve our services and user experience',
      'Send updates or service-related communication'
    ],
    note: 'We do not sell, rent, or misuse your personal data.'
  },
  security: {
    title: 'Data Security',
    introduction: 'We implement appropriate security measures to protect your data:',
    items: [
      'Secure storage systems',
      'Restricted access to sensitive information',
      'Protection against unauthorized access'
    ],
    note: 'Your information is handled with strict confidentiality.'
  },
  sharing: {
    title: 'Data Sharing Policy',
    introduction: 'We do not share your personal information with third parties except:',
    items: [
      'When required by law',
      'With authorized professionals for service delivery',
      'With your consent'
    ],
    note: 'Your privacy is our priority.'
  },
  cookies: {
    title: 'Cookies Policy',
    body: 'Our website may use cookies to enhance user experience, analyze website performance, and personalize content. You can disable cookies through your browser settings.'
  },
  rights: {
    title: 'Your Rights',
    introduction: 'You have the right to:',
    items: [
      'Access your personal data',
      'Request correction of information',
      'Request deletion subject to legal requirements'
    ],
    note: 'Contact us for any data-related requests.'
  },
  updates: {
    title: 'Policy Updates',
    body: 'We may update this Privacy Policy from time to time. Users are advised to review this page periodically.'
  },
  finalNote: {
    label: 'Final Note',
    title: 'We keep your trust at the center',
    body: 'We are committed to maintaining trust, transparency, and data security in all our services.',
    updatedLabel: 'Last Updated',
    updatedAt: 'August 29, 2026'
  },
  contact: {
    label: 'Contact Us',
    title: 'For privacy-related concerns',
    email: 'info@praveenjandassociates.com',
    phone: '+91 8169887643',
    description: 'Contact us for data-related requests, corrections, or deletion requests subject to legal requirements.'
  },
  testimonials: {
    rating: '5/5 Client Rating',
    quotes: [
      'Transparent and professional service.',
      'Clear privacy standards and trustworthy firm.',
      'Reliable and ethical practices.'
    ]
  },
  seo: {
    label: 'SEO alignment',
    phrases: [
      'Data protection policy India',
      'Website privacy policy India',
      'Financial services data privacy',
      'Personal information security',
      'Secure financial services'
    ]
  },
  callToAction: {
    title: 'Need Help With Privacy Questions?',
    description: 'We are here to help clarify any concerns.',
    contactLabel: 'Contact Us',
    whatsappLabel: 'WhatsApp'
  }
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const hasExactKeys = (value: Record<string, unknown>, keys: string[]): boolean =>
  Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));

const isPlainText = (value: unknown, maxLength = 3000): value is string =>
  typeof value === 'string' &&
  value.length <= maxLength &&
  !/[<>]/.test(value) &&
  !Array.from(value).some((character) => {
    const code = character.charCodeAt(0);
    return code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127;
  });

const isTextList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.length > 0 && value.every((item) => isPlainText(item));

const isPolicyContent = (value: unknown): value is PrivacyPolicyContent => {
  if (!isRecord(value) || !hasExactKeys(value, [
    'hero', 'introduction', 'coverage', 'policySections', 'collection', 'usage',
    'security', 'sharing', 'cookies', 'rights', 'updates', 'finalNote', 'contact',
    'testimonials', 'seo', 'callToAction'
  ])) return false;

  const textSection = (section: unknown, keys: string[]) =>
    isRecord(section) && hasExactKeys(section, keys) &&
    Object.values(section).every((item) => isPlainText(item));
  const listSection = (section: unknown, keys: string[], listKey: string) => {
    if (!isRecord(section) || !hasExactKeys(section, keys)) return false;
    return Object.entries(section).every(([key, item]) =>
      key === listKey ? isTextList(item) : isPlainText(item));
  };

  if (!textSection(value.hero, ['label', 'title', 'tagline', 'description']) ||
    !textSection(value.policySections, ['label', 'title', 'description']) ||
    !textSection(value.cookies, ['title', 'body']) ||
    !textSection(value.updates, ['title', 'body']) ||
    !textSection(value.finalNote, ['label', 'title', 'body', 'updatedLabel', 'updatedAt']) ||
    !textSection(value.contact, ['label', 'title', 'email', 'phone', 'description']) ||
    !textSection(value.callToAction, ['title', 'description', 'contactLabel', 'whatsappLabel']) ||
    !listSection(value.introduction, ['label', 'title', 'body', 'assurances'], 'assurances') ||
    !listSection(value.coverage, ['label', 'title', 'points'], 'points') ||
    !listSection(value.usage, ['title', 'introduction', 'items', 'note'], 'items') ||
    !listSection(value.security, ['title', 'introduction', 'items', 'note'], 'items') ||
    !listSection(value.sharing, ['title', 'introduction', 'items', 'note'], 'items') ||
    !listSection(value.rights, ['title', 'introduction', 'items', 'note'], 'items') ||
    !listSection(value.testimonials, ['rating', 'quotes'], 'quotes') ||
    !listSection(value.seo, ['label', 'phrases'], 'phrases')) return false;

  if (!isRecord(value.collection) ||
    !hasExactKeys(value.collection, ['title', 'introduction', 'groups', 'note']) ||
    !isPlainText(value.collection.title) ||
    !isPlainText(value.collection.introduction) ||
    !isPlainText(value.collection.note) ||
    !Array.isArray(value.collection.groups) ||
    value.collection.groups.length === 0 ||
    !value.collection.groups.every((group) =>
      isRecord(group) &&
      hasExactKeys(group, ['title', 'items']) &&
      isPlainText(group.title) &&
      isTextList(group.items))) return false;

  const email = (value.contact as Record<string, unknown>).email;
  const phone = (value.contact as Record<string, unknown>).phone;
  return typeof email === 'string' &&
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email) &&
    typeof phone === 'string' &&
    /^\+?[\d ()-]+$/.test(phone) &&
    phone.replace(/\D/g, '').length >= 7 &&
    phone.replace(/\D/g, '').length <= 15;
};

export const isValidCMSPrivacyPolicy = (page: unknown): page is CMSPrivacyPolicy => {
  if (!isRecord(page) ||
    (typeof page.id !== 'string' && typeof page.id !== 'number') ||
    page.slug !== 'privacy-policy' ||
    page.status !== 'published' ||
    page.template !== 'privacy-policy' ||
    typeof page.title !== 'string' ||
    page.title.trim() === '' ||
    (page.meta_title !== undefined && !isPlainText(page.meta_title, 255)) ||
    (page.meta_description !== undefined && !isPlainText(page.meta_description, 2000)) ||
    !Array.isArray(page.blocks_json) ||
    page.blocks_json.length !== 1) return false;

  const [block] = page.blocks_json;
  return isRecord(block) &&
    block.id === 'privacy-policy-content' &&
    block.type === 'privacyPolicy' &&
    block.visibility !== false &&
    (block.visibility === undefined || typeof block.visibility === 'boolean') &&
    (block.order === undefined || block.order === 0) &&
    isPolicyContent(block.data);
};
