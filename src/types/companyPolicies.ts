export type CompanyPolicyCardId = "privacy-policy" | "terms-and-conditions" | "disclaimer";

export interface CompanyPoliciesContent {
  hero: {
    label: string;
    title: string;
    tagline: string;
    description: string;
    introduction: string;
  };
  policyCards: Array<{
    id: CompanyPolicyCardId;
    title: string;
    description: string;
    covers: string[];
  }>;
  about: {
    label: string;
    title: string;
    points: string[];
    description: string;
  };
  commitment: { label: string; items: string[] };
  highlights: Array<{ title: string; points: string[] }>;
  seo: { label: string; title: string; terms: string[] };
  callToAction: {
    title: string;
    description: string;
    contactLabel: string;
    whatsappLabel: string;
  };
}

export interface CMSCompanyPolicies {
  id: number | string;
  title: string;
  slug: "company-policies";
  meta_title?: string;
  meta_description?: string;
  status: "published";
  template: "company-policies";
  blocks_json: [
    {
      id: "company-policies-content";
      type: "companyPolicies";
      data: CompanyPoliciesContent;
      visibility?: boolean;
      order?: number;
    },
  ];
}

export const DEFAULT_COMPANY_POLICIES_CONTENT: CompanyPoliciesContent = {
  hero: {
    label: "Company Policies",
    title: "Company Policies - Praveen J & Associates",
    tagline: "Transparency, Trust & Compliance - Our Commitment to You",
    description:
      "At Praveen J & Associates, we believe in maintaining complete transparency in how we operate, protect your data, and deliver our services.",
    introduction:
      "Explore our policies to understand your rights, responsibilities, and our commitment to professional standards.",
  },
  policyCards: [
    {
      id: "privacy-policy",
      title: "Privacy Policy",
      description:
        "Understand how we collect, use, store, and protect your personal and financial data.",
      covers: [
        "Data collection and usage",
        "Data protection measures",
        "User rights and confidentiality",
      ],
    },
    {
      id: "terms-and-conditions",
      title: "Terms & Conditions",
      description: "Learn the terms governing the use of our website and professional services.",
      covers: ["User responsibilities", "Service terms", "Payment and usage policies"],
    },
    {
      id: "disclaimer",
      title: "Disclaimer",
      description: "Know the limitations of information and services provided on our website.",
      covers: [
        "General information disclaimer",
        "Limitation of liability",
        "Professional advice guidelines",
      ],
    },
  ],
  about: {
    label: "About Our Policies",
    title: "What these policies are designed to ensure",
    points: [
      "Transparency in services",
      "Protection of client data",
      "Clear communication of terms",
      "Legal and ethical compliance",
    ],
    description: "We prioritize trust, security, and professionalism in every interaction.",
  },
  commitment: {
    label: "Our Commitment",
    items: [
      "Protecting your data and privacy",
      "Delivering transparent and ethical services",
      "Maintaining compliance with legal standards",
      "Providing accurate and reliable information",
    ],
  },
  highlights: [
    {
      title: "Why These Policies Matter",
      points: [
        "Understand how your data is handled",
        "Know your rights and responsibilities",
        "Make informed decisions",
        "Build trust with our services",
      ],
    },
    {
      title: "Who Should Read This?",
      points: [
        "Website users",
        "Clients and customers",
        "Businesses and individuals",
        "Anyone using our services",
      ],
    },
    {
      title: "Trusted by Clients",
      points: [
        "Transparent and professional service.",
        "Clear policies and trustworthy firm.",
        "Reliable and ethical practices.",
      ],
    },
    {
      title: "Client Rating",
      points: [
        "5/5 Rating on Google",
        "Simple explanations",
        "Quick support",
        "Professional guidance",
      ],
    },
  ],
  seo: {
    label: "SEO Alignment",
    title: "Target keywords covered naturally in this page",
    terms: [
      "Data protection policy India",
      "Website terms and privacy India",
      "Financial services privacy policy",
      "CA firm terms and conditions",
      "Tax consultancy policies",
    ],
  },
  callToAction: {
    title: "Have Questions About Our Policies?",
    description: "We’re here to help clarify any concerns.",
    contactLabel: "Contact Us",
    whatsappLabel: "Chat with Us on WhatsApp",
  },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const hasDisallowedControlCharacter = (value: string): boolean =>
  Array.from(value).some((character) => {
    const code = character.charCodeAt(0);
    return code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127;
  });

const isPlainText = (value: unknown, maxLength = 2000): value is string =>
  typeof value === "string" &&
  value.length <= maxLength &&
  !/[<>]/.test(value) &&
  !hasDisallowedControlCharacter(value);

const isTextList = (value: unknown): value is string[] =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.length <= 50 &&
  value.every((item) => isPlainText(item, 1000) && item.trim() !== "");

const hasTextField = (
  record: Record<string, unknown>,
  field: string,
  maxLength = 2000,
): boolean => {
  const value = record[field];
  return isPlainText(value, maxLength) && value.trim() !== "";
};

export const isValidCMSCompanyPolicies = (page: unknown): page is CMSCompanyPolicies => {
  if (
    !isRecord(page) ||
    (typeof page.id !== "string" && typeof page.id !== "number") ||
    page.slug !== "company-policies" ||
    page.status !== "published" ||
    page.template !== "company-policies" ||
    typeof page.title !== "string" ||
    page.title.trim() === "" ||
    (page.meta_title !== undefined && !isPlainText(page.meta_title, 255)) ||
    (page.meta_description !== undefined && !isPlainText(page.meta_description, 2000)) ||
    !Array.isArray(page.blocks_json) ||
    page.blocks_json.length !== 1
  )
    return false;

  const [block] = page.blocks_json;
  if (
    !isRecord(block) ||
    block.id !== "company-policies-content" ||
    block.type !== "companyPolicies" ||
    block.visibility === false ||
    (block.visibility !== undefined && typeof block.visibility !== "boolean") ||
    (block.order !== undefined && block.order !== 0) ||
    !isRecord(block.data)
  )
    return false;

  const data = block.data;
  const hero = data.hero;
  const about = data.about;
  const commitment = data.commitment;
  const seo = data.seo;
  const callToAction = data.callToAction;
  const expectedCardIds = ["privacy-policy", "terms-and-conditions", "disclaimer"];
  return (
    isRecord(hero) &&
    ["label", "title", "tagline", "description", "introduction"].every((key) =>
      hasTextField(hero, key),
    ) &&
    Array.isArray(data.policyCards) &&
    data.policyCards.length === expectedCardIds.length &&
    data.policyCards.every(
      (card, index) =>
        isRecord(card) &&
        card.id === expectedCardIds[index] &&
        isPlainText(card.title, 255) &&
        card.title.trim() !== "" &&
        isPlainText(card.description, 2000) &&
        card.description.trim() !== "" &&
        isTextList(card.covers),
    ) &&
    isRecord(about) &&
    hasTextField(about, "label") &&
    hasTextField(about, "title") &&
    isTextList(about.points) &&
    hasTextField(about, "description") &&
    isRecord(commitment) &&
    hasTextField(commitment, "label") &&
    isTextList(commitment.items) &&
    Array.isArray(data.highlights) &&
    data.highlights.length > 0 &&
    data.highlights.length <= 8 &&
    data.highlights.every(
      (item) =>
        isRecord(item) &&
        isPlainText(item.title, 255) &&
        item.title.trim() !== "" &&
        isTextList(item.points),
    ) &&
    isRecord(seo) &&
    hasTextField(seo, "label") &&
    hasTextField(seo, "title") &&
    isTextList(seo.terms) &&
    isRecord(callToAction) &&
    ["title", "description", "contactLabel", "whatsappLabel"].every((key) =>
      hasTextField(callToAction, key),
    )
  );
};
