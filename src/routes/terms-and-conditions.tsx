import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { LegalLayout } from "./privacy-policy";
import { getCMSTermsConditions } from "@/services/cmsApi";
import { DEFAULT_TERMS_CONDITIONS_CONTENT } from "@/types/termsConditions";

export const Route = createFileRoute("/terms-and-conditions")({
  loader: async () => getCMSTermsConditions(),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.meta_title?.trim() || DEFAULT_TERMS_CONDITIONS_CONTENT.hero.title },
      {
        name: "description",
        content:
          loaderData?.meta_description?.trim() ||
          "Terms governing the use of Praveen J & Associates website and professional CA services.",
      },
    ],
    links: [{ rel: "canonical", href: "/terms-and-conditions" }],
  }),
  component: TermsConditionsPage,
});

function TermsConditionsPage() {
  const page = Route.useLoaderData();
  const content = page?.blocks_json[0].data ?? DEFAULT_TERMS_CONDITIONS_CONTENT;
  return (
    <LegalLayout
      icon={FileText}
      title={content.hero.title}
      tagline={content.hero.tagline}
      subtitle={content.hero.subtitle}
      sections={content.sections}
    />
  );
}
