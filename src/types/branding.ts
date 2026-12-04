import type { PublicContactSettings } from "@/types/contactPage";
import type { PublicSocialLinks } from "@/types/socialLinks";

export interface PublicBrandingSettings {
  site_name: string;
  site_logo_url: string;
  footer_logo_url: string;
  favicon_url: string;
  header_logo_height: number;
  header_logo_mobile_height: number;
  header_logo_scrolled_height: number;
  header_logo_scrolled_mobile_height: number;
  header_logo_max_width: number;
  footer_logo_height: number;
  footer_logo_mobile_height: number;
  footer_logo_max_width: number;
}

export interface PublicSiteSettings {
  contact: PublicContactSettings;
  branding: PublicBrandingSettings;
  social: PublicSocialLinks;
}

export const DEFAULT_PUBLIC_BRANDING_SETTINGS: PublicBrandingSettings = {
  site_name: "Praveen J & Associates",
  site_logo_url: "",
  footer_logo_url: "",
  favicon_url: "",
  header_logo_height: 44,
  header_logo_mobile_height: 36,
  header_logo_scrolled_height: 36,
  header_logo_scrolled_mobile_height: 32,
  header_logo_max_width: 220,
  footer_logo_height: 44,
  footer_logo_mobile_height: 36,
  footer_logo_max_width: 220,
};

const isSafeAssetUrl = (value: unknown): value is string => {
  if (typeof value !== "string" || value.length > 2048 || value.startsWith("//") || /[\u0000-\u0020\\]/.test(value)) {
    return false;
  }
  if (value === "" || value.startsWith("/")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
};

const normalizeDimension = (value: unknown, fallback: number, min: number, max: number): number => {
  const dimension = typeof value === "number" ? value : Number(value);
  return Number.isInteger(dimension) && dimension >= min && dimension <= max ? dimension : fallback;
};

export const normalizePublicBrandingSettings = (value: unknown): PublicBrandingSettings => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return DEFAULT_PUBLIC_BRANDING_SETTINGS;
  }
  const settings = value as Record<string, unknown>;
  const siteName = typeof settings.site_name === "string" ? settings.site_name.trim() : "";
  const nameIsSafe = siteName.length > 0 &&
    siteName.length <= 120 &&
    !/[<>]/.test(siteName) &&
    !/[\u0000-\u001f\u007f]/.test(siteName);

  return {
    site_name: nameIsSafe ? siteName : DEFAULT_PUBLIC_BRANDING_SETTINGS.site_name,
    site_logo_url: isSafeAssetUrl(settings.site_logo_url) ? settings.site_logo_url : "",
    footer_logo_url: isSafeAssetUrl(settings.footer_logo_url) ? settings.footer_logo_url : "",
    favicon_url: isSafeAssetUrl(settings.favicon_url) ? settings.favicon_url : "",
    header_logo_height: normalizeDimension(settings.header_logo_height, 44, 24, 96),
    header_logo_mobile_height: normalizeDimension(settings.header_logo_mobile_height, 36, 20, 80),
    header_logo_scrolled_height: normalizeDimension(settings.header_logo_scrolled_height, 36, 20, 80),
    header_logo_scrolled_mobile_height: normalizeDimension(settings.header_logo_scrolled_mobile_height, 32, 16, 72),
    header_logo_max_width: normalizeDimension(settings.header_logo_max_width, 220, 80, 400),
    footer_logo_height: normalizeDimension(settings.footer_logo_height, 44, 24, 120),
    footer_logo_mobile_height: normalizeDimension(settings.footer_logo_mobile_height, 36, 20, 96),
    footer_logo_max_width: normalizeDimension(settings.footer_logo_max_width, 220, 80, 400),
  };
};
