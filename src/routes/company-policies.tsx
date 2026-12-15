import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { createFileRoute } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ComponentType } from "react";
import {
  ArrowRight,
  AlertTriangle,
  FileText,
  LockKeyhole,
  MessageCircle,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer, FloatingWhatsApp } from "@/components/site/Footer";
import { getCMSCompanyPolicies } from "@/services/cmsApi";
import {
  DEFAULT_COMPANY_POLICIES_CONTENT,
  type CompanyPolicyCardId,
} from "@/types/companyPolicies";

function Link({
  to,
  params,
  ...props
}: {
  to: string;
  params?: Record<string, string | number>;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  let href = to;
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      href = href.replace("$" + key, String(value));
    }
  }
  return <a href={href} {...props} />;
}

export const Route = createFileRoute("/company-policies")({
  loader: async () => getCMSCompanyPolicies(),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.meta_title?.trim() || DEFAULT_COMPANY_POLICIES_CONTENT.hero.title },
      {
        name: "description",
        content:
          loaderData?.meta_description?.trim() ||
          "Read the Company Policies of Praveen J & Associates, including Privacy Policy, Terms & Conditions, and Disclaimer.",
      },
    ],
    links: [{ rel: "canonical", href: "/company-policies" }],
  }),
  component: CompanyPolicies,
});

const policyIcons: Record<CompanyPolicyCardId, ComponentType<{ className?: string }>> = {
  "privacy-policy": Shield,
  "terms-and-conditions": FileText,
  disclaimer: AlertTriangle,
};

const policyRoutes: Record<CompanyPolicyCardId, string> = {
  "privacy-policy": "/privacy-policy",
  "terms-and-conditions": "/terms-and-conditions",
  disclaimer: "/disclaimer",
};

function CompanyPolicies() {
  const page = Route.useLoaderData();
  const content = page?.blocks_json[0].data ?? DEFAULT_COMPANY_POLICIES_CONTENT;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-brand/5 via-white to-brand/5 py-16 lg:py-20">
          <div className="container mx-auto max-w-4xl px-4 text-center">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/30">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
              <LockKeyhole className="h-4 w-4" />
              {content.hero.label}
            </p>
            <h1 className="mt-5 font-display text-3xl font-bold text-ink md:text-5xl">
              {content.hero.title}
            </h1>
            <p className="mt-4 text-xl font-semibold text-brand">{content.hero.tagline}</p>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              {content.hero.description}
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              {content.hero.introduction}
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="grid gap-6 md:grid-cols-3">
              {content.policyCards.map((card) => {
                const Icon = policyIcons[card.id];
                return (
                  <article key={card.title} className="rounded-3xl border bg-white p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold text-ink">{card.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {card.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {card.covers.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-ink/80">
                          <Sparkles className="mt-0.5 h-4 w-4 flex-none text-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={policyRoutes[card.id]}
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-brand transition hover:text-brand/80"
                    >
                      View {card.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-14">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
                  <ShieldCheck className="h-4 w-4" />
                  {content.about.label}
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold text-ink">
                  {content.about.title}
                </h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {content.about.points.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border bg-brand/5 p-4 text-sm font-medium text-ink"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-muted-foreground">{content.about.description}</p>
              </div>
              <div className="rounded-3xl border bg-brand/5 p-6">
                <p className="text-sm font-semibold text-brand">{content.commitment.label}</p>
                <ul className="mt-5 space-y-4">
                  {content.commitment.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink">
                      <Shield className="mt-0.5 h-5 w-5 flex-none text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-14">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {content.highlights.map((card, index) => (
                <article
                  key={`${index}-${card.title}`}
                  className="rounded-3xl border bg-white p-6 shadow-sm"
                >
                  <h3 className="font-display text-xl font-bold text-ink">{card.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {card.points.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Star className="mt-0.5 h-4 w-4 flex-none fill-amber-400 text-amber-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-14">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="rounded-3xl border bg-slate-50 p-8">
              <p className="text-sm font-semibold text-brand">{content.seo.label}</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink">{content.seo.title}</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {content.seo.terms.map((term) => (
                  <span
                    key={term}
                    className="rounded-full border bg-white px-4 py-2 text-sm text-ink shadow-sm"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-brand py-16 text-white">
          <div className="container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-2xl font-bold md:text-4xl">
              {content.callToAction.title}
            </h2>
            <p className="mt-3 text-white/90">{content.callToAction.description}</p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-brand transition hover:bg-white/90"
              >
                {content.callToAction.contactLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <WhatsAppLink
                href="https://wa.me/918169887643"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                {content.callToAction.whatsappLabel}
              </WhatsAppLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
