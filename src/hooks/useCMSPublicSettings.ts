import { useQuery } from "@tanstack/react-query";
import { getCMSPublicSettings } from "@/services/cmsApi";

export const CMS_PUBLIC_SETTINGS_QUERY_KEY = ["public-site-settings"] as const;

export function useCMSPublicSettings() {
  return useQuery({
    queryKey: CMS_PUBLIC_SETTINGS_QUERY_KEY,
    queryFn: getCMSPublicSettings,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
