import { useQuery } from "@tanstack/react-query";
import { getCMSSectionPages } from "@/services/cmsApi";

export const CMS_SECTION_PAGES_QUERY_KEY = ["cms-section-pages"] as const;

export function useCMSSectionPages() {
  return useQuery({
    queryKey: CMS_SECTION_PAGES_QUERY_KEY,
    queryFn: getCMSSectionPages,
    staleTime: 0,
    retry: false,
  });
}
