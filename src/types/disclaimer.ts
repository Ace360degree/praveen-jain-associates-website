import type { TermsConditionsContent, TermsConditionsSection } from "./termsConditions";

export type DisclaimerContent = TermsConditionsContent;
export type DisclaimerSection = TermsConditionsSection;

export interface CMSDisclaimer {
  id: number | string;
  title: string;
  slug: "disclaimer";
  meta_title?: string;
  meta_description?: string;
  status: "published";
  template: "disclaimer";
  blocks_json: [
    {
      id: "disclaimer-content";
      type: "disclaimer";
      data: DisclaimerContent;
      visibility?: boolean;
      order?: number;
    },
  ];
}

export const DEFAULT_DISCLAIMER_CONTENT: DisclaimerContent = {
  hero: {
    title: "Legal Disclaimer — Praveen J & Associates",
    tagline: "Important Information About Our Services",
    subtitle:
      "The information provided by Praveen J & Associates is for general guidance only and should not be considered professional advice without consultation.",
  },
  sections: [
    {
      title: "General Disclaimer",
      intro:
        "All content on this website is published in good faith and for general informational purposes only. While we strive for accuracy, we do not guarantee:",
      bullets: ["Completeness", "Reliability", "Accuracy of information"],
      note: "Users are advised to seek professional consultation before making decisions.",
    },
    {
      title: "Professional Advice Disclaimer",
      intro: "Our services include taxation, compliance, and financial advisory.",
      bullets: [
        "Information shared on the website or via communication does not constitute professional advice unless we are formally engaged",
        "Every financial situation is unique and requires personalized consultation",
      ],
    },
    {
      title: "Limitation of Liability",
      intro: "Praveen J & Associates shall not be held liable for:",
      bullets: [
        "Any losses or damages arising from use of this website",
        "Decisions taken based on general information",
        "Errors or omissions in content",
        "Delays or failures due to external factors",
      ],
      note: "Use of information is at your own risk.",
    },
    {
      title: "External Links Disclaimer",
      intro:
        "Our website may contain links to third-party websites. We provide links for convenience but do not control or guarantee external content. We are not responsible for third-party websites.",
    },
    {
      title: "Service Disclaimer",
      bullets: [
        "Services are provided based on client-provided data",
        "Accuracy depends on correctness of information shared",
        "Timelines may vary due to regulatory authorities",
      ],
    },
    {
      title: "No Guarantee Disclaimer",
      intro: "We do not guarantee:",
      bullets: [
        "Specific financial outcomes",
        "Tax savings results",
        "Approval timelines from authorities",
      ],
      note: "Professional services are advisory in nature.",
    },
    {
      title: "Changes to Disclaimer",
      intro:
        "We reserve the right to update this disclaimer at any time. Users are advised to review this page periodically.",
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

export const isValidCMSDisclaimer = (page: unknown): page is CMSDisclaimer => {
  if (
    !isRecord(page) ||
    (typeof page.id !== "string" && typeof page.id !== "number") ||
    page.slug !== "disclaimer" ||
    page.status !== "published" ||
    page.template !== "disclaimer" ||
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
    block.id !== "disclaimer-content" ||
    block.type !== "disclaimer" ||
    block.visibility === false ||
    (block.visibility !== undefined && typeof block.visibility !== "boolean") ||
    (block.order !== undefined && block.order !== 0) ||
    !isRecord(block.data)
  )
    return false;

  const { hero, sections } = block.data;
  return (
    isRecord(hero) &&
    isPlainText(hero.title, 2000) &&
    hero.title.trim() !== "" &&
    isPlainText(hero.tagline, 2000) &&
    hero.tagline.trim() !== "" &&
    isPlainText(hero.subtitle, 2000) &&
    hero.subtitle.trim() !== "" &&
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
            section.bullets.every(
              (bullet) => isPlainText(bullet, 1000) && bullet.trim() !== "",
            ))) &&
        Boolean(
          (typeof section.intro === "string" && section.intro.trim()) ||
          (typeof section.note === "string" && section.note.trim()) ||
          (Array.isArray(section.bullets) && section.bullets.length > 0),
        ),
    )
  );
};
