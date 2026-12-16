export const CMS_PAGE_SECTIONS = [
  { id: "income-tax", path: "/income-tax" },
  { id: "gst", path: "/gst" },
  { id: "tds-tcs", path: "/tds-tcs" },
  { id: "accounting-audit", path: "/accounting-audit-services" },
  { id: "bank-loan", path: "/bank-loan" },
  { id: "mca-roc", path: "/mca" },
  { id: "registrations", path: "/registrations" },
  { id: "consultation", path: "/consultation" },
  { id: "compliance", path: "/compliance" },
] as const;

export type CMSPageSectionId = (typeof CMS_PAGE_SECTIONS)[number]["id"];

export const isCMSPageSectionId = (value: string): value is CMSPageSectionId =>
  CMS_PAGE_SECTIONS.some((section) => section.id === value);

export const getCMSPageSectionHref = (sectionId: CMSPageSectionId, slug: string): string => {
  const section = CMS_PAGE_SECTIONS.find(({ id }) => id === sectionId);
  return `${section?.path}/${encodeURIComponent(slug)}`;
};
