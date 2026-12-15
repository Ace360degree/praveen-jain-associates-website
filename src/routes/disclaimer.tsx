import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import { LegalLayout } from "./privacy-policy";
import { getCMSDisclaimer } from "@/services/cmsApi";
import { DEFAULT_DISCLAIMER_CONTENT } from "@/types/disclaimer";

export const Route = createFileRoute("/disclaimer")({
  loader: async () => getCMSDisclaimer(),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.meta_title?.trim() || DEFAULT_DISCLAIMER_CONTENT.hero.title },
      {
        name: "description",
        content:
          loaderData?.meta_description?.trim() ||
          "Important information about the use of content and services provided by Praveen J & Associates.",
      },
    ],
    links: [{ rel: "canonical", href: "/disclaimer" }],
  }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  const page = Route.useLoaderData();
  const content = page?.blocks_json[0].data ?? DEFAULT_DISCLAIMER_CONTENT;
  return (
    <LegalLayout
      icon={AlertTriangle}
      title={content.hero.title}
      tagline={content.hero.tagline}
      subtitle={content.hero.subtitle}
      sections={content.sections}
    />
  );
}
