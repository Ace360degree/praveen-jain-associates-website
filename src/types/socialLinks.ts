export interface PublicSocialLinks {
  linkedin: string;
  instagram: string;
  facebook: string;
  youtube: string;
}

export const DEFAULT_PUBLIC_SOCIAL_LINKS: PublicSocialLinks = {
  linkedin: "",
  instagram: "",
  facebook: "",
  youtube: "",
};

const SOCIAL_LINK_SETTINGS = {
  linkedin: { key: "social_linkedin_url", domains: ["linkedin.com"] },
  instagram: { key: "social_instagram_url", domains: ["instagram.com"] },
  facebook: { key: "social_facebook_url", domains: ["facebook.com"] },
  youtube: { key: "social_youtube_url", domains: ["youtube.com"] },
} as const;

const isSafeSocialProfileUrl = (value: unknown, domains: readonly string[]): value is string => {
  if (
    typeof value !== "string" ||
    value.length > 2048 ||
    value !== value.trim() ||
    /[\u0000-\u0020\\]/.test(value)
  ) {
    return false;
  }

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      domains.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
};

export const normalizePublicSocialLinks = (value: unknown): PublicSocialLinks => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return DEFAULT_PUBLIC_SOCIAL_LINKS;
  }

  const settings = value as Record<string, unknown>;
  const normalize = (platform: keyof typeof SOCIAL_LINK_SETTINGS) => {
    const { key, domains } = SOCIAL_LINK_SETTINGS[platform];
    const url = settings[key];
    return isSafeSocialProfileUrl(url, domains) ? url : "";
  };

  return {
    linkedin: normalize("linkedin"),
    instagram: normalize("instagram"),
    facebook: normalize("facebook"),
    youtube: normalize("youtube"),
  };
};
