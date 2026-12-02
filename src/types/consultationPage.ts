import { CONSULTATION_SERVICES } from "@/data/consultationServices";

export interface ConsultationPageContent {
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    description: string;
    primaryCtaLabel: string;
    whatsappCtaLabel: string;
    trustMetrics: string[];
    formHeading: string;
    formDescription: string;
    formSubmitLabel: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    privacyNote: string;
  };
  about: {
    heading: string;
    description: string;
    focusHeading: string;
    focusAreas: string[];
    closingText: string;
  };
  consultationAreas: {
    heading: string;
    description: string;
    categories: { title: string; points: string[] }[];
    categoryCtaLabel: string;
    servicesHeading: string;
    serviceCardLinkLabel: string;
    serviceCards: { slug: string; title: string; description: string }[];
  };
  whyConsultCA: {
    heading: string;
    points: string[];
    closingText: string;
  };
  commonProblems: {
    heading: string;
    description: string;
    items: string[];
  };
  howWeHelp: {
    heading: string;
    description: string;
    items: string[];
  };
  process: {
    heading: string;
    description: string;
    steps: { title: string; text: string }[];
  };
  audience: {
    heading: string;
    items: string[];
  };
  trust: {
    heading: string;
    ratingLabel: string;
    reviews: string[];
    ctaLabel: string;
  };
  faq: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    heading: string;
    description: string;
    bookingLabel: string;
    whatsappLabel: string;
  };
}

export const DEFAULT_CONSULTATION_CONTENT: ConsultationPageContent = {
  hero: {
    badge: "Quick consultation with practical, actionable advice",
    heading: "Expert Tax & Business Consultation Services in India – Talk to CA Today",
    subheading: "Get Clear Answers for Your Tax & Business Questions",
    description: "Talk to experienced Chartered Accountants for expert guidance on tax, GST, company setup, and compliance.",
    primaryCtaLabel: "Book Consultation Now",
    whatsappCtaLabel: "Chat with CA on WhatsApp",
    trustMetrics: ["5/5", "CA Verified", "100% Confidential"],
    formHeading: "Book Consultation / Callback",
    formDescription: "Share details, our CA will connect with you shortly.",
    formSubmitLabel: "Request Callback",
    namePlaceholder: "Full Name",
    phonePlaceholder: "Mobile Number",
    emailPlaceholder: "Email",
    privacyNote: "No spam. 100% confidential.",
  },
  about: {
    heading: "About Our Consultation Services",
    description: "Whether you’re starting a business or managing compliance, getting the right advice at the right time is crucial.",
    focusHeading: "We provide expert consultation for:",
    focusAreas: [
      "Business setup and registration",
      "GST and tax planning",
      "Company and LLP compliance",
      "Financial and legal guidance",
    ],
    closingText: "Get clarity before making important business decisions.",
  },
  consultationAreas: {
    heading: "Consultation Areas",
    description: "Get expert advice tailored to your business needs.",
    categories: [
      {
        title: "Business Setup Consultation",
        points: [
          "Pvt Ltd, LLP, Proprietorship guidance",
          "Structure selection advice",
          "Registration process understanding",
        ],
      },
      {
        title: "Tax & GST Consultation",
        points: [
          "Income tax planning",
          "GST registration and filing",
          "Tax saving strategies",
        ],
      },
      {
        title: "Compliance Consultation",
        points: [
          "ROC and MCA compliance",
          "Annual filing requirements",
          "Legal and regulatory guidance",
        ],
      },
      {
        title: "Business & Financial Advisory",
        points: [
          "Business structuring",
          "Financial planning",
          "Growth and scaling advice",
        ],
      },
    ],
    categoryCtaLabel: "Book Slot",
    servicesHeading: "Specific Tax Calculators & Live Sessions",
    serviceCardLinkLabel: "Learn more",
    serviceCards: CONSULTATION_SERVICES.map(({ slug, title, heroLead }) => ({
      slug,
      title,
      description: heroLead,
    })),
  },
  whyConsultCA: {
    heading: "Why Consult a CA?",
    points: [
      "Avoid costly mistakes",
      "Get expert insights",
      "Make informed decisions",
      "Save time and money",
      "Stay compliant with laws",
    ],
    closingText: "Right advice at the right time can save your business.",
  },
  commonProblems: {
    heading: "Common Problems People Face",
    description: "A quick consultation can solve these issues.",
    items: [
      "Confusion in business structure",
      "Lack of tax planning",
      "Compliance mistakes",
      "Wrong financial decisions",
      "Delayed filings",
    ],
  },
  howWeHelp: {
    heading: "How We Help You",
    description: "Simple, clear, and practical consultation.",
    items: [
      "Understand your business situation",
      "Provide clear and actionable advice",
      "Suggest best solutions",
      "Guide next steps",
      "Offer ongoing support",
    ],
  },
  process: {
    heading: "How It Works",
    description: "Quick and hassle-free process.",
    steps: [
      { title: "Book consultation", text: "Fill online form or WhatsApp us." },
      { title: "Share your query", text: "Tell us your specific question or goal." },
      { title: "Talk to CA", text: "Connect via Call, WhatsApp, or Online Meeting." },
      { title: "Get expert advice", text: "Receive clear, practical guidance." },
      { title: "Take action confidently", text: "Execute with zero confusion." },
    ],
  },
  audience: {
    heading: "Who Should Opt For This?",
    items: [
      "Entrepreneurs and startups",
      "Business owners",
      "Freelancers and professionals",
      "Companies and LLPs",
      "Anyone needing tax or compliance advice",
    ],
  },
  trust: {
    heading: "Client Reviews & Trust",
    ratingLabel: "5/5 Client Rating",
    reviews: [
      "Got clear guidance for my business setup.",
      "Very helpful tax consultation.",
      "Quick and practical advice.",
    ],
    ctaLabel: "Consult a CA Today",
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What can I ask in consultation?",
        answer: "Anything related to tax, GST, business setup, or compliance.",
      },
      {
        question: "How is consultation provided?",
        answer: "Via call, WhatsApp, or online meeting.",
      },
      {
        question: "Is consultation paid?",
        answer: "Basic consultation may be free or chargeable depending on scope.",
      },
      {
        question: "How long is the consultation?",
        answer: "Typically 15–30 minutes.",
      },
      {
        question: "Can I continue services after consultation?",
        answer: "Yes, we offer complete end-to-end services.",
      },
    ],
  },
  finalCta: {
    heading: "Talk to a CA Today – Get Clarity & Take the Right Decision",
    description: "Don’t guess—get expert advice.",
    bookingLabel: "Book Consultation Now",
    whatsappLabel: "Chat with CA on WhatsApp",
  },
};

const isPlainText = (value: unknown, maxLength = 2000): value is string =>
  typeof value === "string" &&
  value.length <= maxLength &&
  !/[<>]/.test(value) &&
  !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value);

const hasExactKeys = (value: unknown, keys: string[]) =>
  value !== null &&
  typeof value === "object" &&
  !Array.isArray(value) &&
  Object.keys(value).length === keys.length &&
  keys.every((key) => Object.hasOwn(value, key));

const isTextList = (value: unknown, maximum = 30): value is string[] =>
  Array.isArray(value) && value.length <= maximum && value.every((item) => isPlainText(item));

const isTextPairList = (value: unknown, first: string, second: string, maximum = 30) =>
  Array.isArray(value) &&
  value.length <= maximum &&
  value.every((item) =>
    hasExactKeys(item, [first, second]) &&
    isPlainText((item as Record<string, unknown>)[first]) &&
    isPlainText((item as Record<string, unknown>)[second])
  );

const isConsultationContent = (value: unknown): value is ConsultationPageContent => {
  const sectionFields: Record<keyof ConsultationPageContent, string[]> = {
    hero: [
      "badge", "heading", "subheading", "description", "primaryCtaLabel", "whatsappCtaLabel",
      "trustMetrics", "formHeading", "formDescription", "formSubmitLabel", "namePlaceholder",
      "phonePlaceholder", "emailPlaceholder", "privacyNote",
    ],
    about: ["heading", "description", "focusHeading", "focusAreas", "closingText"],
    consultationAreas: ["heading", "description", "categories", "categoryCtaLabel", "servicesHeading", "serviceCardLinkLabel", "serviceCards"],
    whyConsultCA: ["heading", "points", "closingText"],
    commonProblems: ["heading", "description", "items"],
    howWeHelp: ["heading", "description", "items"],
    process: ["heading", "description", "steps"],
    audience: ["heading", "items"],
    trust: ["heading", "ratingLabel", "reviews", "ctaLabel"],
    faq: ["heading", "items"],
    finalCta: ["heading", "description", "bookingLabel", "whatsappLabel"],
  };
  if (!hasExactKeys(value, Object.keys(sectionFields))) return false;

  const content = value as Record<string, unknown>;
  for (const [section, fields] of Object.entries(sectionFields)) {
    if (!hasExactKeys(content[section], fields)) return false;
    const sectionData = content[section] as Record<string, unknown>;
    for (const [field, fieldValue] of Object.entries(sectionData)) {
      if (field === "items" && section === "faq") {
        if (!isTextPairList(fieldValue, "question", "answer")) return false;
      } else if (field === "trustMetrics" || field === "focusAreas" || field === "points" ||
        field === "items" || field === "reviews") {
        if (!isTextList(fieldValue)) return false;
      } else if (field === "categories") {
        if (!Array.isArray(fieldValue) || fieldValue.length > 12 ||
          !fieldValue.every((category) =>
            hasExactKeys(category, ["title", "points"]) &&
            isPlainText((category as Record<string, unknown>).title) &&
            isTextList((category as Record<string, unknown>).points, 20))) return false;
      } else if (field === "serviceCards") {
        const validSlugs = new Set(CONSULTATION_SERVICES.map((service) => service.slug));
        const seenSlugs = new Set<string>();
        if (!Array.isArray(fieldValue) || fieldValue.length > validSlugs.size) return false;
        for (const card of fieldValue) {
          if (!hasExactKeys(card, ["slug", "title", "description"])) return false;
          const service = card as Record<string, unknown>;
          if (typeof service.slug !== "string" ||
            !validSlugs.has(service.slug) ||
            seenSlugs.has(service.slug) ||
            !isPlainText(service.title) ||
            !isPlainText(service.description)) return false;
          seenSlugs.add(service.slug);
        }
      } else if (field === "steps") {
        if (!isTextPairList(fieldValue, "title", "text", 20)) return false;
      } else if (!isPlainText(fieldValue)) {
        return false;
      }
    }
  }
  return true;
};

const hasMissingText = (value: unknown): boolean => {
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0 || value.some(hasMissingText);
  if (value && typeof value === "object") return Object.values(value).some(hasMissingText);
  return false;
};

export interface CMSConsultationPage {
  id: number | string;
  title: string;
  slug: "consultation";
  meta_title?: string;
  meta_description?: string;
  template: "consultation";
  status: "published";
  blocks_json: [{ id: "consultation-content"; type: "consultationPage"; data: ConsultationPageContent }];
}

export const isValidCMSConsultationPage = (page: unknown): page is CMSConsultationPage => {
  if (!page || typeof page !== "object" || Array.isArray(page)) return false;
  const candidate = page as Record<string, unknown>;
  if (
    typeof candidate.title !== "string" ||
    candidate.title.trim() === "" ||
    (candidate.meta_title !== undefined && !isPlainText(candidate.meta_title, 255)) ||
    (candidate.meta_description !== undefined && !isPlainText(candidate.meta_description, 2000)) ||
    candidate.slug !== "consultation" ||
    candidate.status !== "published" ||
    candidate.template !== "consultation" ||
    !Array.isArray(candidate.blocks_json) ||
    candidate.blocks_json.length !== 1
  ) return false;
  const [block] = candidate.blocks_json;
  return Boolean(
    block &&
    typeof block === "object" &&
    !Array.isArray(block) &&
    (block as Record<string, unknown>).id === "consultation-content" &&
    (block as Record<string, unknown>).type === "consultationPage" &&
    (block as Record<string, unknown>).visibility !== false &&
    ((block as Record<string, unknown>).visibility === undefined ||
      typeof (block as Record<string, unknown>).visibility === "boolean") &&
    ((block as Record<string, unknown>).order === undefined ||
      (block as Record<string, unknown>).order === 0) &&
    isConsultationContent((block as Record<string, unknown>).data) &&
    !hasMissingText((block as Record<string, unknown>).data)
  );
};
