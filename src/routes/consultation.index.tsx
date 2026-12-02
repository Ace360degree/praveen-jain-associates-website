import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ServiceHeroForm } from "@/components/site/ServiceHeroForm";
import { useState } from "react";
import {
  Sparkles, ArrowRight, MessageCircle, Star, ShieldCheck, BadgeCheck,
  ChevronDown, Phone, CheckCircle2, AlertTriangle, Building2, Receipt,
  Scale, TrendingUp, Users
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer, FloatingWhatsApp } from "@/components/site/Footer";
import { getCMSConsultationPage } from "@/services/cmsApi";
import {
  DEFAULT_CONSULTATION_CONTENT,
  type ConsultationPageContent,
} from "@/types/consultationPage";

export const Route = createFileRoute("/consultation/")({
  loader: async () => getCMSConsultationPage(),
  head: ({ loaderData }) => {
    const content = loaderData?.blocks_json[0].data ?? DEFAULT_CONSULTATION_CONTENT;
    const title = loaderData?.meta_title?.trim() || loaderData?.title ||
      "Expert Tax & Business Consultation Services in India – Talk to CA Today | Praveen J & Associates";
    const description = loaderData?.meta_description?.trim() || content.hero.description;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: "/consultation" },
      ],
      links: [{ rel: "canonical", href: "/consultation" }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: content.faq.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        },
      ],
    };
  },
  component: ConsultationHub,
});

function ConsultationHub() {
  const page = Route.useLoaderData();
  const content = page?.blocks_json[0].data ?? DEFAULT_CONSULTATION_CONTENT;

  return (
    <div className="min-h-screen flex flex-col min-w-0 overflow-x-hidden">
      <Header />
      <main className="flex-1 min-w-0">
        <Hero content={content.hero} />
        <AboutServices content={content.about} />
        <ConsultationAreas content={content.consultationAreas} />
        <WhyConsultCA content={content.whyConsultCA} />
        <CommonProblems content={content.commonProblems} />
        <HowWeHelp content={content.howWeHelp} />
        <Process content={content.process} />
        <WhoShouldOpt content={content.audience} />
        <Trust content={content.trust} />
        <FAQ content={content.faq} />
        <FinalCTA content={content.finalCta} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Hero({ content }: { content: ConsultationPageContent["hero"] }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand/5 via-white to-brand/5 py-10 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl min-w-0 box-border w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 text-brand px-3 py-1 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5 shrink-0" /> {content.badge}
          </span>
          <h1 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-ink break-words min-w-0">
            {content.heading}
          </h1>
          <p className="mt-3 text-base sm:text-lg font-semibold text-brand">
            {content.subheading}
          </p>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {content.description}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a href="#lead" className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-brand text-white px-6 py-3 font-semibold shadow-lg shadow-brand/30 hover:bg-brand/90 transition-all text-center">
              {content.primaryCtaLabel} <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
            <WhatsAppLink href="https://wa.me/918169887643" target="_blank" rel="noreferrer" className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 text-[#128C7E] px-6 py-3 font-semibold hover:bg-[#25D366]/20 transition-all text-center">
              <MessageCircle className="h-4 w-4 shrink-0" /> {content.whatsappCtaLabel}
            </WhatsAppLink>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            {content.trustMetrics.map((metric, index) => (
              <span key={`${metric}-${index}`} className="flex items-center gap-1">
                {index === 0 ? (
                  <>
                    {[...Array(5)].map((_, starIndex) => <Star key={starIndex} className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />)}
                    <span className="ml-1 font-semibold text-ink">{metric}</span>
                  </>
                ) : index === 1 ? (
                  <><ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" /> {metric}</>
                ) : (
                  <><BadgeCheck className="h-4 w-4 text-brand shrink-0" /> {metric}</>
                )}
              </span>
            ))}
          </div>
        </div>
        <ServiceHeroForm
          title={content.formHeading}
          subtitle={content.formDescription}
          serviceName="General Service"
          ctaText={content.formSubmitLabel}
          formName="Service Hero Form"
          ctaLocation="Route Hero Section"
          namePlaceholder={content.namePlaceholder}
          phonePlaceholder={content.phonePlaceholder}
          emailPlaceholder={content.emailPlaceholder}
          privacyNote={content.privacyNote}
        />
      </div>
    </section>
  );
}

function AboutServices({ content }: { content: ConsultationPageContent["about"] }) {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl min-w-0 box-border">
        <div className="rounded-2xl bg-gradient-to-br from-brand/5 to-transparent border border-brand/20 p-6 sm:p-8 lg:p-10">
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-ink">
            {content.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {content.description}
          </p>
          <div className="mt-6">
            <h3 className="font-semibold text-ink text-sm sm:text-base mb-3">{content.focusHeading}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {content.focusAreas.map((item) => (
                <div key={item} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border text-sm text-ink font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-6 text-sm font-semibold text-brand flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0" /> {content.closingText}
          </p>
        </div>
      </div>
    </section>
  );
}

function ConsultationAreas({ content }: { content: ConsultationPageContent["consultationAreas"] }) {
  const categoryIcons = [Building2, Receipt, Scale, TrendingUp];
  return (
    <section id="services" className="py-10 sm:py-14 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <p className="text-center text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl mx-auto">
          {content.description}
        </p>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {content.categories.map((area, index) => {
            const Icon = categoryIcons[index] ?? Building2;
            return (
              <div key={area.title} className="p-5 sm:p-6 rounded-2xl border bg-white shadow-sm flex flex-col justify-between">
                <div>
                  <div className="h-11 w-11 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 shrink-0" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">{area.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {area.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#lead" className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
                  {content.categoryCtaLabel} <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-10 pt-8 border-t">
          <h3 className="font-display text-xl font-bold text-ink text-center mb-6">{content.servicesHeading}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {content.serviceCards.map((service) => (
              <Link
                key={service.slug}
                to="/consultation/$slug"
                params={{ slug: service.slug }}
                className="group p-5 rounded-xl border bg-white hover:border-brand/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display font-bold text-ink text-sm sm:text-base group-hover:text-brand transition-colors">{service.title}</h4>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{service.description}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                  {content.serviceCardLinkLabel} <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyConsultCA({ content }: { content: ConsultationPageContent["whyConsultCA"] }) {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.points.map((p) => (
            <div key={p} className="flex items-center gap-3 p-4 rounded-xl border bg-brand/5">
              <CheckCircle2 className="h-5 w-5 text-brand shrink-0" />
              <span className="font-semibold text-sm sm:text-base text-ink">{p}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm font-semibold text-brand">
          {content.closingText}
        </p>
      </div>
    </section>
  );
}

function CommonProblems({ content }: { content: ConsultationPageContent["commonProblems"] }) {
  return (
    <section className="py-10 sm:py-14 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <p className="text-center text-xs sm:text-sm text-muted-foreground mt-1">{content.description}</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.items.map((prob) => (
            <div key={prob} className="flex items-start gap-3 p-4 rounded-xl border bg-red-50/40">
              <AlertTriangle className="h-5 w-5 text-brand shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-ink">{prob}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowWeHelp({ content }: { content: ConsultationPageContent["howWeHelp"] }) {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <p className="text-center text-xs sm:text-sm font-medium text-brand mt-1">{content.description}</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.items.map((p) => (
            <div key={p} className="p-5 rounded-xl border bg-white hover:border-brand/30 transition-all shadow-sm">
              <BadgeCheck className="h-6 w-6 text-brand mb-2" />
              <p className="text-sm font-semibold text-ink">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process({ content }: { content: ConsultationPageContent["process"] }) {
  return (
    <section className="py-10 sm:py-14 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <p className="text-center text-xs sm:text-sm text-muted-foreground mt-1">{content.description}</p>
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {content.steps.map((s, i) => (
            <div key={s.title} className="p-5 rounded-xl border bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="h-8 w-8 rounded-full bg-brand text-white flex items-center justify-center font-bold text-xs shadow-md mb-3">{i + 1}</div>
                <h3 className="font-bold text-ink text-sm sm:text-base">{s.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoShouldOpt({ content }: { content: ConsultationPageContent["audience"] }) {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.items.map((w) => (
            <div key={w} className="flex items-center gap-3 p-4 rounded-xl border bg-white shadow-sm">
              <Users className="h-5 w-5 text-brand shrink-0" />
              <span className="text-sm font-semibold text-ink">{w}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust({ content }: { content: ConsultationPageContent["trust"] }) {
  return (
    <section className="py-10 sm:py-14 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl min-w-0 box-border text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">{content.heading}</h2>
        <div className="mt-2 flex items-center justify-center gap-1.5 text-sm">
          {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />)}
          <span className="font-bold text-ink"> {content.ratingLabel}</span>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {content.reviews.map((r) => (
            <blockquote key={r} className="p-5 rounded-xl border bg-white text-sm italic text-ink shadow-sm">"{r}"</blockquote>
          ))}
        </div>
        <div className="mt-8">
          <a href="#lead" className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-6 py-3 font-semibold shadow-lg shadow-brand/30 hover:bg-brand/90 transition-all text-sm">
            {content.ctaLabel} <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}

function FAQ({ content }: { content: ConsultationPageContent["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <div className="mt-6 sm:mt-8 space-y-3">
          {content.items.map((item, i) => (
            <div key={`${item.question}-${i}`} className="rounded-xl border bg-white overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
              >
                <span className="font-semibold text-ink text-sm sm:text-base">{item.question}</span>
                <ChevronDown className={`h-5 w-5 text-brand shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-muted-foreground">{item.answer}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ content }: { content: ConsultationPageContent["finalCta"] }) {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-brand to-brand/80 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl min-w-0 box-border">
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
          {content.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-white/90">{content.description}</p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
          <a href="#lead" className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-white text-brand px-6 py-3 font-semibold shadow-lg hover:scale-105 transition-transform text-center">
            {content.bookingLabel} <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
          <WhatsAppLink href="https://wa.me/918169887643" target="_blank" rel="noreferrer" className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 backdrop-blur border border-white/30 px-6 py-3 font-semibold hover:bg-white/20 transition-colors text-center">
            <MessageCircle className="h-4 w-4 shrink-0" /> {content.whatsappLabel}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
