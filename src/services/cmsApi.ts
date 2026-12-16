import { isValidCMSHomepage, type CMSHomepage } from "@/types/homepage";
import {
  isValidContactUsPage,
  normalizePublicContactSettings,
  type ContactUsContent,
  type PublicContactSettings,
} from "@/types/contactPage";
import { isValidCMSPrivacyPolicy, type CMSPrivacyPolicy } from "@/types/privacyPolicy";
import { isValidCMSTermsConditions, type CMSTermsConditions } from "@/types/termsConditions";
import { isValidCMSDisclaimer, type CMSDisclaimer } from "@/types/disclaimer";
import { isValidCMSCompanyPolicies, type CMSCompanyPolicies } from "@/types/companyPolicies";
import { isValidCMSPhotosVideosPage, type CMSPhotosVideosPage } from "@/types/photosVideos";
import {
  isValidCMSConsultationPage,
  type CMSConsultationPage,
} from "@/types/consultationPage";
import {
  DEFAULT_PUBLIC_BRANDING_SETTINGS,
  normalizePublicBrandingSettings,
  type PublicSiteSettings,
} from "@/types/branding";
import {
  DEFAULT_PUBLIC_SOCIAL_LINKS,
  normalizePublicSocialLinks,
} from "@/types/socialLinks";
import { isCMSPageSectionId, type CMSPageSectionId } from "@/data/cmsPageSections";
import { getCMSApiEndpoint } from "./cmsApiBase";

export interface CMSSectionPage {
  id: number | string;
  title: string;
  slug: string;
  section: CMSPageSectionId;
}

export interface CMSPageBlock {
  id: string;
  type: string;
  data: any;
  visibility?: boolean;
  order?: number;
}

export interface CMSPage {
  id: number | string;
  title: string;
  slug: string;
  meta_title?: string;
  meta_description?: string;
  template: string;
  status: 'published' | 'draft';
  blocks_json: CMSPageBlock[];
}

const logCMSValidationFailure = (slug: string) => {
  console.error(`[cms] Published page '${slug}' failed website validation; using existing fallback content.`);
};

const logCMSPageFallback = (slug: string) => {
  console.warn(`[cms] No valid published page '${slug}' is available; using existing fallback content.`);
};

export const getCMSPageBySlug = async (slug: string): Promise<CMSPage | null> => {
  try {
    const response = await fetch(getCMSApiEndpoint(`pages/slug/${encodeURIComponent(slug)}`), {
      cache: "no-store",
    });
    if (response.redirected) {
      console.error(`[cms] Page API request for '${slug}' was redirected; check the API URL and Preview access settings.`);
      return null;
    }
    if (!response.ok) {
      if (response.status === 404) {
        console.warn(`[cms] No published page found for '${slug}' (missing or unpublished).`);
      } else {
        console.error(`[cms] Page API request for '${slug}' failed with HTTP ${response.status}.`);
      }
      return null;
    }
    if (!response.headers.get('content-type')?.includes('application/json')) {
      console.error(`[cms] Page API for '${slug}' returned a non-JSON response.`);
      return null;
    }
    let data: unknown;
    try {
      data = await response.json();
    } catch (error) {
      console.error(`[cms] Page API for '${slug}' returned invalid JSON:`, error);
      return null;
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      console.error(`[cms] Page API returned an invalid response for '${slug}'.`);
      return null;
    }
    const page = { ...(data as Record<string, unknown>) };
    if (page.slug !== slug || typeof page.title !== 'string') {
      console.error(`[cms] Page API response did not match the requested page '${slug}'.`);
      return null;
    }
    if (page.status !== 'published') {
      console.warn(`[cms] Page '${slug}' is not published; using existing fallback content.`);
      return null;
    }
    if (page.meta_title !== undefined && typeof page.meta_title !== 'string') {
      console.error(`[cms] Page '${slug}' has an invalid meta_title.`);
      return null;
    }
    if (page.meta_description !== undefined && typeof page.meta_description !== 'string') {
      console.error(`[cms] Page '${slug}' has an invalid meta_description.`);
      return null;
    }
    if (typeof page.blocks_json === 'string') {
      try {
        page.blocks_json = JSON.parse(page.blocks_json);
      } catch {
        console.error(`[cms] Page '${slug}' contains invalid blocks_json.`);
        return null;
      }
    }
    if (!Array.isArray(page.blocks_json)) {
      console.error(`[cms] Page '${slug}' has no valid blocks_json array.`);
      return null;
    }
    if ((typeof page.id !== 'string' && typeof page.id !== 'number') || typeof page.template !== 'string') {
      console.error(`[cms] Page '${slug}' is missing its id or template.`);
      return null;
    }
    return page as unknown as CMSPage;
  } catch (error) {
    console.error(`[cms] Page API request for '${slug}' failed before a response was received:`, error);
    return null;
  }
};

export const getCMSSectionPages = async (): Promise<CMSSectionPage[]> => {
  try {
    const response = await fetch(getCMSApiEndpoint("pages/sections"), { cache: "no-store" });
    if (response.redirected) {
      console.error(
        "[cms] Section pages API request was redirected; check the API URL and Preview access settings.",
      );
      return [];
    }
    if (!response.ok) {
      console.error(`[cms] Section pages API failed with HTTP ${response.status}.`);
      return [];
    }
    if (!response.headers.get("content-type")?.includes("application/json")) {
      console.error("[cms] Section pages API returned a non-JSON response.");
      return [];
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      console.error("[cms] Section pages API returned an invalid response.");
      return [];
    }

    return data.filter((page): page is CMSSectionPage =>
      Boolean(
        page &&
        typeof page === "object" &&
        (typeof page.id === "number" || typeof page.id === "string") &&
        typeof page.title === "string" &&
        page.title.trim() &&
        typeof page.slug === "string" &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.slug) &&
        typeof page.section === "string" &&
        isCMSPageSectionId(page.section),
      ),
    );
  } catch (error) {
    console.error("[cms] Section pages API request failed before a response was received:", error);
    return [];
  }
};

export const getCMSHomepage = async (): Promise<CMSHomepage | null> => {
  const page = await getCMSPageBySlug('homepage');
  if (!page) {
    logCMSPageFallback('homepage');
    return null;
  }
  if (!isValidCMSHomepage(page)) {
    logCMSValidationFailure('homepage');
    return null;
  }
  return page;
};

export const getCMSContactPage = async (): Promise<
  | (CMSPage & {
      blocks_json: [{ id: string; type: string; data: ContactUsContent }];
    })
  | null
> => {
  const page = await getCMSPageBySlug("contact-us");
  if (!page) {
    logCMSPageFallback('contact-us');
    return null;
  }
  if (!isValidContactUsPage(page)) {
    logCMSValidationFailure('contact-us');
    return null;
  }
  return page;
};

export const getCMSPrivacyPolicy = async (): Promise<CMSPrivacyPolicy | null> => {
  const page = await getCMSPageBySlug('privacy-policy');
  if (!page) {
    logCMSPageFallback('privacy-policy');
    return null;
  }
  if (!isValidCMSPrivacyPolicy(page)) {
    logCMSValidationFailure('privacy-policy');
    return null;
  }
  return page;
};

export const getCMSTermsConditions = async (): Promise<CMSTermsConditions | null> => {
  const page = await getCMSPageBySlug('terms-and-conditions');
  if (!page) {
    logCMSPageFallback('terms-and-conditions');
    return null;
  }
  if (!isValidCMSTermsConditions(page)) {
    logCMSValidationFailure('terms-and-conditions');
    return null;
  }
  return page;
};

export const getCMSDisclaimer = async (): Promise<CMSDisclaimer | null> => {
  const page = await getCMSPageBySlug('disclaimer');
  if (!page) {
    logCMSPageFallback('disclaimer');
    return null;
  }
  if (!isValidCMSDisclaimer(page)) {
    logCMSValidationFailure('disclaimer');
    return null;
  }
  return page;
};

export const getCMSCompanyPolicies = async (): Promise<CMSCompanyPolicies | null> => {
  const page = await getCMSPageBySlug('company-policies');
  if (!page) {
    logCMSPageFallback('company-policies');
    return null;
  }
  if (!isValidCMSCompanyPolicies(page)) {
    logCMSValidationFailure('company-policies');
    return null;
  }
  return page;
};

export const getCMSPhotosVideosPage = async (): Promise<CMSPhotosVideosPage | null> => {
  const page = await getCMSPageBySlug('photos-videos');
  if (!page) {
    logCMSPageFallback('photos-videos');
    return null;
  }
  if (!isValidCMSPhotosVideosPage(page)) {
    logCMSValidationFailure('photos-videos');
    return null;
  }
  return page;
};

export const getCMSConsultationPage = async (): Promise<CMSConsultationPage | null> => {
  const page = await getCMSPageBySlug('consultation');
  if (!page) {
    logCMSPageFallback('consultation');
    return null;
  }
  if (!isValidCMSConsultationPage(page)) {
    logCMSValidationFailure('consultation');
    return null;
  }
  return page;
};

export const getCMSContactSettings = async (): Promise<PublicContactSettings> => {
  return (await getCMSPublicSettings()).contact;
};

export const getCMSBrandingSettings = async () => {
  return (await getCMSPublicSettings()).branding;
};

export const getCMSPublicSettings = async (): Promise<PublicSiteSettings> => {
  try {
    const response = await fetch(getCMSApiEndpoint("settings/public"), { cache: "no-store" });
    if (response.redirected) {
      console.error('[cms] Public settings API request was redirected; check the API URL and Preview access settings.');
      return {
        contact: {},
        branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
        social: DEFAULT_PUBLIC_SOCIAL_LINKS,
      };
    }
    if (!response.ok) {
      console.error(`[cms] Public settings API failed with HTTP ${response.status}; using website defaults.`);
      return {
        contact: {},
        branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
        social: DEFAULT_PUBLIC_SOCIAL_LINKS,
      };
    }
    if (!response.headers.get('content-type')?.includes('application/json')) {
      console.error('[cms] Public settings API returned a non-JSON response; using website defaults.');
      return {
        contact: {},
        branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
        social: DEFAULT_PUBLIC_SOCIAL_LINKS,
      };
    }
    let settings: unknown;
    try {
      settings = await response.json();
    } catch (error) {
      console.error('[cms] Public settings API returned invalid JSON; using website defaults:', error);
      return {
        contact: {},
        branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
        social: DEFAULT_PUBLIC_SOCIAL_LINKS,
      };
    }
    if (!settings || typeof settings !== 'object' || Array.isArray(settings)) {
      console.error('[cms] Public settings API returned an invalid response; using website defaults.');
      return {
        contact: {},
        branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
        social: DEFAULT_PUBLIC_SOCIAL_LINKS,
      };
    }
    try {
      return {
        contact: normalizePublicContactSettings(settings),
        branding: normalizePublicBrandingSettings(settings),
        social: normalizePublicSocialLinks(settings),
      };
    } catch (error) {
      console.error('[cms] Public settings failed validation; using website defaults:', error);
      return {
        contact: {},
        branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
        social: DEFAULT_PUBLIC_SOCIAL_LINKS,
      };
    }
  } catch (error) {
    console.error("[cms] Public settings API request failed; using website defaults:", error);
    return {
      contact: {},
      branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
      social: DEFAULT_PUBLIC_SOCIAL_LINKS,
    };
  }
};
