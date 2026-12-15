export interface TermsConditionsSection {
  title: string;
  intro?: string;
  bullets?: string[];
  note?: string;
}

export interface TermsConditionsContent {
  hero: {
    title: string;
    tagline: string;
    subtitle: string;
  };
  sections: TermsConditionsSection[];
}

export interface CMSTermsConditions {
  id: number | string;
  title: string;
  slug: "terms-and-conditions";
  meta_title?: string;
  meta_description?: string;
  status: "published";
  template: "terms-and-conditions";
  blocks_json: [
    {
      id: "terms-and-conditions-content";
      type: "termsConditions";
      data: TermsConditionsContent;
      visibility?: boolean;
      order?: number;
    },
  ];
}

export const DEFAULT_TERMS_CONDITIONS_CONTENT: TermsConditionsContent = {
  hero: {
    title: "Terms & Conditions — Praveen J & Associates",
    tagline: "Please Read Our Terms Before Using Our Services",
    subtitle:
      "By accessing our website or services, you agree to comply with the following terms — ensuring transparency, trust and professional service standards.",
  },
  sections: [
    {
      title: "Introduction",
      intro:
        "These Terms & Conditions govern your use of the website and services provided by Praveen J & Associates. By using our services, you acknowledge that you have read, understood, and agreed to these terms.",
    },
    {
      title: "Use of Services",
      intro: "By using our services, you agree:",
      bullets: [
        "To provide accurate and complete information",
        "Not to misuse our services or website",
        "To comply with applicable laws and regulations",
      ],
      note: "Any misuse may result in termination of services.",
    },
    {
      title: "Scope of Services",
      intro: "We provide professional services including:",
      bullets: [
        "Tax consultation and filing",
        "GST and compliance services",
        "Business registration and advisory",
        "Accounting and financial support",
      ],
      note: "Services are delivered based on information provided by the client.",
    },
    {
      title: "Client Responsibilities",
      bullets: [
        "Providing correct and complete data",
        "Sharing documents on time",
        "Responding to queries promptly",
        "Reviewing submissions before approval",
      ],
      note: "Delays or errors from the client side may affect service timelines.",
    },
    {
      title: "Fees & Payments",
      bullets: [
        "Fees will be communicated before starting work",
        "Payments must be made as agreed",
        "Additional services may incur extra charges",
      ],
      note: "No hidden charges policy is followed.",
    },
    {
      title: "Limitation of Liability",
      intro: "Praveen J & Associates shall not be liable for:",
      bullets: [
        "Decisions made without professional consultation",
        "Incorrect or incomplete information provided by clients",
        "Delays caused by government portals or third parties",
      ],
    },
    {
      title: "Confidentiality",
      bullets: [
        "All client information is kept strictly confidential",
        "Data is used only for service delivery",
        "No unauthorized sharing of client data",
      ],
    },
    {
      title: "Prohibited Use",
      intro: "Users must not:",
      bullets: [
        "Use the website for unlawful purposes",
        "Attempt to breach website security",
        "Misrepresent identity or information",
      ],
    },
    {
      title: "Cancellation & Termination",
      bullets: [
        "Services may be terminated in case of non-payment or misuse",
        "Clients can request cancellation as per agreed terms",
        "Refunds (if applicable) depend on service stage",
      ],
    },
    {
      title: "Changes to Terms",
      intro:
        "We reserve the right to update these Terms & Conditions at any time. Continued use of the website implies acceptance of updated terms.",
    },
    {
      title: "Governing Law",
      intro:
        "These terms are governed by the laws of India. Any disputes shall be subject to jurisdiction of Mumbai courts.",
    },
  ],
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const hasDisallowedControlCharacter = (value: string): boolean =>
  Array.from(value).some((character) => {
    const code = character.charCodeAt(0);
    return code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127;
  });

const isPlainText = (value: unknown, maxLength: number): value is string =>
  typeof value === "string" &&
  value.length <= maxLength &&
  !/[<>]/.test(value) &&
  !hasDisallowedControlCharacter(value);

export const isValidCMSTermsConditions = (page: unknown): page is CMSTermsConditions => {
  if (
    !isRecord(page) ||
    (typeof page.id !== "string" && typeof page.id !== "number") ||
    page.slug !== "terms-and-conditions" ||
    page.status !== "published" ||
    page.template !== "terms-and-conditions" ||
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
    block.id !== "terms-and-conditions-content" ||
    block.type !== "termsConditions" ||
    block.visibility === false ||
    (block.visibility !== undefined && typeof block.visibility !== "boolean") ||
    (block.order !== undefined && block.order !== 0) ||
    !isRecord(block.data)
  )
    return false;

  const { hero, sections } = block.data;
  return (
    isRecord(hero) &&
    typeof hero.title === "string" &&
    typeof hero.tagline === "string" &&
    typeof hero.subtitle === "string" &&
    Array.isArray(sections) &&
    sections.length > 0 &&
    sections.every(
      (section) =>
        isRecord(section) &&
        isPlainText(section.title, 255) &&
        section.title.trim() !== "" &&
        Object.keys(section).every((key) => ["title", "intro", "bullets", "note"].includes(key)) &&
        (section.intro === undefined || isPlainText(section.intro, 3000)) &&
        (section.note === undefined || isPlainText(section.note, 2000)) &&
        (section.bullets === undefined ||
          (Array.isArray(section.bullets) &&
            section.bullets.length > 0 &&
            section.bullets.length <= 50 &&
            section.bullets.every(
              (bullet) => isPlainText(bullet, 1000) && bullet.trim() !== "",
            ))) &&
        Boolean(
          (typeof section.intro === "string" && section.intro.trim()) ||
          (typeof section.note === "string" && section.note.trim()) ||
          (Array.isArray(section.bullets) && section.bullets.length > 0),
        ),
    ) &&
    isPlainText(hero.title, 2000) &&
    hero.title.trim() !== "" &&
    isPlainText(hero.tagline, 2000) &&
    hero.tagline.trim() !== "" &&
    isPlainText(hero.subtitle, 2000) &&
    hero.subtitle.trim() !== ""
  );
};
