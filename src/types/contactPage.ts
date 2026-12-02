export interface ContactUsContent {
  intro: {
    badge: string;
    heading: string;
    subheading: string;
    description: string;
    callCtaLabel: string;
    whatsappCtaLabel: string;
  };
  heroForm: {
    heading: string;
    description: string;
    submitLabel: string;
  };
  getInTouch: {
    heading: string;
    description: string;
    closingText: string;
  };
  contactDetails: {
    heading: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    officeHours: string;
  };
  map: {
    heading: string;
    description: string;
    embedUrl: string;
    linkLabel: string;
    directionsUrl: string;
  };
  quickForm: {
    heading: string;
    description: string;
    submitLabel: string;
  };
  finalCta: {
    heading: string;
    description: string;
    callCtaLabel: string;
    whatsappCtaLabel: string;
  };
}

export interface PublicContactSettings {
  contact_phone?: string;
  whatsapp_number?: string;
  contact_email?: string;
  office_address?: string;
}

const CONTACT_FIELDS: Record<keyof ContactUsContent, string[]> = {
  intro: ["badge", "heading", "subheading", "description", "callCtaLabel", "whatsappCtaLabel"],
  heroForm: ["heading", "description", "submitLabel"],
  getInTouch: ["heading", "description", "closingText"],
  contactDetails: [
    "heading",
    "addressLabel",
    "phoneLabel",
    "emailLabel",
    "hoursLabel",
    "officeHours",
  ],
  map: ["heading", "description", "embedUrl", "linkLabel", "directionsUrl"],
  quickForm: ["heading", "description", "submitLabel"],
  finalCta: ["heading", "description", "callCtaLabel", "whatsappCtaLabel"],
};

const hasDisallowedControl = (value: string): boolean => {
  for (const character of value) {
    const code = character.charCodeAt(0);
    if (code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127) {
      return true;
    }
  }
  return false;
};

const isPlainText = (value: unknown, maxLength = 3000): value is string =>
  typeof value === "string" &&
  value.length <= maxLength &&
  !/[<>]/.test(value) &&
  !hasDisallowedControl(value);

export const isSafeGoogleMapsUrl = (value: unknown, requireEmbed = false): value is string => {
  if (typeof value !== "string" || value === "") return false;
  try {
    const url = new URL(value);
    const approvedHost = ["google.com", "www.google.com", "maps.google.com"].includes(url.hostname);
    const approvedPath = /^\/maps(?:\/|$)/i.test(url.pathname);
    const isEmbed =
      url.pathname.toLowerCase().startsWith("/maps/embed") ||
      url.searchParams.get("output") === "embed";
    return (
      url.protocol === "https:" &&
      approvedHost &&
      approvedPath &&
      (!requireEmbed || isEmbed) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
};

export const isValidContactUsContent = (value: unknown): value is ContactUsContent => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const content = value as Record<string, unknown>;
  if (Object.keys(content).length !== Object.keys(CONTACT_FIELDS).length) return false;
  for (const [group, fields] of Object.entries(CONTACT_FIELDS)) {
    const section = content[group];
    if (
      !section ||
      typeof section !== "object" ||
      Array.isArray(section) ||
      Object.keys(section).length !== fields.length
    )
      return false;
    for (const field of fields) {
      if (!Object.hasOwn(section, field)) return false;
      const maxLength =
        group === "map" && ["embedUrl", "directionsUrl"].includes(field) ? 2000 : undefined;
      if (!isPlainText((section as Record<string, unknown>)[field], maxLength)) return false;
    }
  }
  const requiredContentPresent = Object.entries(CONTACT_FIELDS).every(([group, fields]) => {
    const section = content[group] as Record<string, unknown>;
    return fields
      .filter((field) => !(group === "map" && field === "directionsUrl"))
      .every((field) => (section[field] as string).trim() !== "");
  });
  return (
    typeof content.map === "object" &&
    content.map !== null &&
    requiredContentPresent &&
    (content.map as ContactUsContent["map"]).embedUrl !== "" &&
    isSafeGoogleMapsUrl((content.map as ContactUsContent["map"]).embedUrl, true) &&
    ((content.map as ContactUsContent["map"]).directionsUrl === "" ||
      isSafeGoogleMapsUrl((content.map as ContactUsContent["map"]).directionsUrl))
  );
};

export const isValidContactUsPage = (page: {
  title: string;
  slug: string;
  status: string;
  template: string;
  blocks_json: Array<{
    id: string;
    type: string;
    data: unknown;
    visibility?: boolean;
    order?: number;
  }>;
}): page is typeof page & {
  blocks_json: [{ id: string; type: string; data: ContactUsContent }];
} => {
  if (
    page.title.trim() === "" ||
    page.slug !== "contact-us" ||
    page.status !== "published" ||
    page.template !== "contact-us" ||
    page.blocks_json.length !== 1
  ) {
    return false;
  }
  const [block] = page.blocks_json;
  return (
    block.id === "contact-us-content" &&
    block.type === "contactUs" &&
    block.visibility !== false &&
    (block.visibility === undefined || typeof block.visibility === "boolean") &&
    (block.order === undefined || block.order === 0) &&
    isValidContactUsContent(block.data)
  );
};

const isValidPhone = (value: unknown): value is string => {
  if (typeof value !== "string" || value.length > 30 || !/^\+?[\d ()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
};

export const normalizePublicContactSettings = (value: unknown): PublicContactSettings => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const settings = value as Record<string, unknown>;
  const normalized: PublicContactSettings = {};
  if (isValidPhone(settings.contact_phone)) normalized.contact_phone = settings.contact_phone;
  if (isValidPhone(settings.whatsapp_number)) normalized.whatsapp_number = settings.whatsapp_number;
  if (
    typeof settings.contact_email === "string" &&
    settings.contact_email.length <= 254 &&
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(settings.contact_email)
  ) {
    normalized.contact_email = settings.contact_email;
  }
  if (isPlainText(settings.office_address, 500))
    normalized.office_address = settings.office_address;
  return normalized;
};
