import { isValidCMSHomepage, type CMSHomepage } from "@/types/homepage";
import {
  isValidContactUsPage,
  normalizePublicContactSettings,
  type ContactUsContent,
  type PublicContactSettings,
} from "@/types/contactPage";
import { isValidCMSPrivacyPolicy, type CMSPrivacyPolicy } from "@/types/privacyPolicy";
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
import { CMS_API_BASE } from "./cmsApiBase";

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

export const getCMSPageBySlug = async (slug: string): Promise<CMSPage | null> => {
  try {
    const response = await fetch(`${CMS_API_BASE}/pages/slug/${slug}`);
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    const page = { ...(data as Record<string, unknown>) };
    if (page.slug !== slug || page.status !== 'published' || typeof page.title !== 'string') return null;
    if (page.meta_title !== undefined && typeof page.meta_title !== 'string') return null;
    if (page.meta_description !== undefined && typeof page.meta_description !== 'string') return null;
    if (typeof page.blocks_json === 'string') {
      try {
        page.blocks_json = JSON.parse(page.blocks_json);
      } catch {
        console.error(`Invalid CMS block JSON for page '${slug}'.`);
        return null;
      }
    }
    if (!Array.isArray(page.blocks_json)) return null;
    if ((typeof page.id !== 'string' && typeof page.id !== 'number') || typeof page.template !== 'string') return null;
    return page as unknown as CMSPage;
  } catch (error) {
    console.error(`Error fetching CMS page for slug '${slug}':`, error);
    return null;
  }
};

export const getCMSHomepage = async (): Promise<CMSHomepage | null> => {
  const page = await getCMSPageBySlug('homepage');
  if (!page || !isValidCMSHomepage(page)) return null;
  return page;
};

export const getCMSContactPage = async (): Promise<
  | (CMSPage & {
      blocks_json: [{ id: string; type: string; data: ContactUsContent }];
    })
  | null
> => {
  const page = await getCMSPageBySlug("contact-us");
  if (!page || !isValidContactUsPage(page)) return null;
  return page;
};

export const getCMSPrivacyPolicy = async (): Promise<CMSPrivacyPolicy | null> => {
  const page = await getCMSPageBySlug('privacy-policy');
  if (!page || !isValidCMSPrivacyPolicy(page)) return null;
  return page;
};

export const getCMSPhotosVideosPage = async (): Promise<CMSPhotosVideosPage | null> => {
  const page = await getCMSPageBySlug('photos-videos');
  if (!page || !isValidCMSPhotosVideosPage(page)) return null;
  return page;
};

export const getCMSConsultationPage = async (): Promise<CMSConsultationPage | null> => {
  const page = await getCMSPageBySlug('consultation');
  if (!page || !isValidCMSConsultationPage(page)) return null;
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
    const response = await fetch(`${CMS_API_BASE}/settings/public`);
    if (!response.ok) {
      return {
        contact: {},
        branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
        social: DEFAULT_PUBLIC_SOCIAL_LINKS,
      };
    }
    const settings = await response.json();
    return {
      contact: normalizePublicContactSettings(settings),
      branding: normalizePublicBrandingSettings(settings),
      social: normalizePublicSocialLinks(settings),
    };
  } catch (error) {
    console.error("Error fetching public site settings:", error);
    return {
      contact: {},
      branding: DEFAULT_PUBLIC_BRANDING_SETTINGS,
      social: DEFAULT_PUBLIC_SOCIAL_LINKS,
    };
  }
};
