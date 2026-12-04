import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import {
  CoreServices,
  BusinessPackages,
  WhyChooseUs,
  AboutSnapshot,
  FreeTools,
  Reviews,
  ConsultationCTA,
  FinalCTA,
} from "@/components/site/Sections";
import { Footer, FloatingWhatsApp } from "@/components/site/Footer";
import { FadeIn } from "@/components/ui/fade-in";
import { getCMSHomepage } from "@/services/cmsApi";
import type { CMSHomepage, CMSHomepageSection } from "@/types/homepage";

const DEFAULT_HOME_TITLE =
  "Praveen J & Associates — Chartered Accountants | Tax, Compliance aur Business Setup";
const DEFAULT_HOME_DESCRIPTION =
  "Apna Business Start, Manage aur Grow Karein. Expert CA support for tax, GST, MCA and business compliance — stress-free, enquiry-based assistance.";

const renderHomepageSection = (block: CMSHomepageSection) => {
  switch (block.type) {
    case "hero":
      return <Hero content={block.data} />;
    case "coreServices":
      return <FadeIn direction="up"><CoreServices content={block.data} /></FadeIn>;
    case "businessPackages":
      return <FadeIn direction="up" delay="delay-75"><BusinessPackages content={block.data} /></FadeIn>;
    case "whyChooseUs":
      return <FadeIn direction="up"><WhyChooseUs content={block.data} /></FadeIn>;
    case "aboutSnapshot":
      return <FadeIn direction="left"><AboutSnapshot content={block.data} /></FadeIn>;
    case "freeTools":
      return <FadeIn direction="up" delay="delay-75"><FreeTools content={block.data} /></FadeIn>;
    case "reviews":
      return <FadeIn direction="up"><Reviews content={block.data} /></FadeIn>;
    case "consultationCTA":
      return <FadeIn direction="up"><ConsultationCTA content={block.data} /></FadeIn>;
    case "finalCTA":
      return <FadeIn direction="up"><FinalCTA content={block.data} /></FadeIn>;
  }
};

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const homepage = await getCMSHomepage();
      if (!homepage) {
        console.warn("[homepage] No valid published CMS homepage; using bundled sections.");
      }
      return homepage;
    } catch (error) {
      console.error("[homepage] CMS loader failed; using bundled sections.", error);
      return null;
    }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData?.meta_title?.trim() || loaderData?.title || DEFAULT_HOME_TITLE,
      },
      {
        name: "description",
        content: loaderData?.meta_description?.trim() || DEFAULT_HOME_DESCRIPTION,
      },
      {
        property: "og:title",
        content: loaderData?.meta_title?.trim() || loaderData?.title || DEFAULT_HOME_TITLE,
      },
      {
        property: "og:description",
        content: loaderData?.meta_description?.trim() || DEFAULT_HOME_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
  errorComponent: HomepageError,
});

function Index() {
  const homepage = Route.useLoaderData() as CMSHomepage | null;
  const sections = homepage?.blocks_json
    .filter((block) => block.visibility !== false)
    .slice()
    .sort((left, right) => (left.order ?? 0) - (right.order ?? 0));

  return <HomepageContent sections={sections} />;
}

function HomepageError({ error }: { error: Error }) {
  console.error("[homepage] Route rendering failed; using bundled sections.", error);
  return <HomepageContent />;
}

function HomepageContent({ sections }: { sections?: CMSHomepageSection[] }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {sections !== undefined
          ? sections.map((block) => <div key={block.id}>{renderHomepageSection(block)}</div>)
          : (
            <>
              <Hero />
              <FadeIn direction="up"><CoreServices /></FadeIn>
              <FadeIn direction="up" delay="delay-75"><BusinessPackages /></FadeIn>
              <FadeIn direction="up"><WhyChooseUs /></FadeIn>
              <FadeIn direction="left"><AboutSnapshot /></FadeIn>
              <FadeIn direction="up" delay="delay-75"><FreeTools /></FadeIn>
              <FadeIn direction="up"><Reviews /></FadeIn>
              <FadeIn direction="up"><ConsultationCTA /></FadeIn>
              <FadeIn direction="up"><FinalCTA /></FadeIn>
            </>
          )}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
