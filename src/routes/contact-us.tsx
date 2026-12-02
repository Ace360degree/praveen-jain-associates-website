import { ServiceHeroForm } from "@/components/site/ServiceHeroForm";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, MessageCircle, Phone, ShieldCheck, Sparkles, Star, BadgeCheck,
  MapPin, Mail, Clock, CheckCircle2, Users, Building2, Briefcase,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer, FloatingWhatsApp } from "@/components/site/Footer";
import { getCMSContactPage, getCMSContactSettings } from "@/services/cmsApi";
import type { ContactUsContent } from "@/types/contactPage";
const PHONE = "+91 8169887643";
const EMAIL = "info@praveenjandassociates.com";
const DEFAULT_ADDRESS = "Praveen J & Associates\nMumbai, India";
const DEFAULT_META_TITLE = "Contact Praveen J & Associates — Expert Tax & CA Services in India";
const DEFAULT_META_DESCRIPTION =
  "Talk to expert Chartered Accountants for tax, GST, MCA, compliance & business setup. Quick callback, WhatsApp & call support. Mumbai-based, pan-India service.";

const DEFAULT_CONTACT_CONTENT: ContactUsContent = {
  intro: {
    badge: "Free Consultation",
    heading: "Contact Praveen J & Associates — Expert Tax & CA Services in India",
    subheading: "Let's solve your tax & business queries today.",
    description: "Get in touch with experienced Chartered Accountants for expert help in tax, GST, compliance, and business setup. Quick response. Expert guidance. Trusted support.",
    callCtaLabel: "Call Now",
    whatsappCtaLabel: "Chat on WhatsApp",
  },
  heroForm: {
    heading: "Get a Callback within 24 Hours",
    description: "Tell us what you need — our CA team will reach out.",
    submitLabel: "Request Callback",
  },
  getInTouch: {
    heading: "Get in Touch",
    description: "Have a question or need professional assistance? Reach out to us for:",
    closingText: "We're here to help you at every step.",
  },
  contactDetails: {
    heading: "Contact Details",
    addressLabel: "Office Address",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Working Hours",
    officeHours: "Mon – Sat: 10:00 AM – 7:00 PM\nSunday: Closed",
  },
  map: {
    heading: "Find Us on Map",
    description: "Visit our office or connect with us online for quick support.",
    embedUrl: "https://www.google.com/maps?q=PRAVEEN+J+and+ASSOCIATES+(Chartered+Accountants)&output=embed",
    linkLabel: "Get directions",
    directionsUrl: "",
  },
  quickForm: {
    heading: "Quick Contact Form",
    description: "Fill out the form and our team will get back to you shortly.",
    submitLabel: "Request Callback",
  },
  finalCta: {
    heading: "Talk to a CA Today — Get Expert Help Instantly",
    description: "Don't wait — solve your tax and compliance issues now.",
    callCtaLabel: "Call Now",
    whatsappCtaLabel: "Chat on WhatsApp",
  },
};

const phoneDigits = (value: string) => value.replace(/\D/g, "");
const phoneHref = (value: string) => `tel:+${phoneDigits(value)}`;
const whatsappHref = (value: string) => `https://wa.me/${phoneDigits(value)}`;

export const Route = createFileRoute("/contact-us")({
  loader: async () => {
    const [page, settings] = await Promise.all([getCMSContactPage(), getCMSContactSettings()]);
    return { page, settings };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    const settings = loaderData?.settings || {};
    const metaTitle = page?.meta_title?.trim() || DEFAULT_META_TITLE;
    const metaDescription = page?.meta_description?.trim() || DEFAULT_META_DESCRIPTION;
    const phone = settings.contact_phone || PHONE;
    const email = settings.contact_email || EMAIL;
    return {
      meta: [
        { title: metaTitle },
        { name: "description", content: metaDescription },
        { property: "og:title", content: page ? metaTitle : "Contact Praveen J & Associates — Expert CA Help" },
        {
          property: "og:description",
          content: page ? metaDescription : "Free callback within 24 hours. Call, WhatsApp or fill the form — trusted CA support.",
        },
        { property: "og:url", content: "/contact-us" },
      ],
      links: [{ rel: "canonical", href: "/contact-us" }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AccountingService",
            name: "Praveen J & Associates",
            email,
            telephone: phone,
            areaServed: "IN",
            address: {
              "@type": "PostalAddress",
              ...(settings.office_address ? { streetAddress: settings.office_address } : {}),
              addressLocality: "Mumbai",
              addressCountry: "IN",
            },
            openingHours: "Mo-Sa 10:00-19:00",
            url: "/contact-us",
          }),
        },
      ],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const { page, settings } = Route.useLoaderData();
  const content = page?.blocks_json[0].data || DEFAULT_CONTACT_CONTENT;
  const phone = settings.contact_phone || PHONE;
  const whatsapp = settings.whatsapp_number || PHONE;
  const email = settings.contact_email || EMAIL;
  const address = settings.office_address || DEFAULT_ADDRESS;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero content={content} phone={phone} whatsapp={whatsapp} />
        <GetInTouch content={content.getInTouch} />
        <ContactDetails content={content.contactDetails} phone={phone} email={email} address={address} />
        <MapSection content={content.map} />
        <QuickForm content={content.quickForm} />
        <WhyContact />
        <WhoCan />
        <Trust />
        <FinalCTA content={content.finalCta} phone={phone} whatsapp={whatsapp} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Hero({
  content,
  phone,
  whatsapp,
}: {
  content: ContactUsContent;
  phone: string;
  whatsapp: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand/5 via-white to-brand/5">
      <div className="container mx-auto px-4 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 text-brand px-3 py-1 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" /> {content.intro.badge}
          </span>
          <h1 className="mt-4 font-display text-3xl md:text-5xl font-bold leading-tight text-ink">
            {content.intro.heading}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            {content.intro.subheading}
          </p>
          <p className="mt-2 text-muted-foreground">
            {content.intro.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={phoneHref(phone)} className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-5 py-3 font-semibold shadow-lg shadow-brand/30 hover:bg-brand/90 transition-all">
              <Phone className="h-4 w-4" /> {content.intro.callCtaLabel}
            </a>
            <a href={whatsappHref(whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] text-white px-5 py-3 font-semibold hover:opacity-90 transition-all">
              <MessageCircle className="h-4 w-4" /> {content.intro.whatsappCtaLabel}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
              <span className="ml-1 font-semibold text-ink">5/5</span>
            </div>
            <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-emerald-600" /> CA Verified</span>
            <span className="flex items-center gap-1"><BadgeCheck className="h-4 w-4 text-brand" /> Trusted by 5000+ Clients</span>
          </div>
        </div>
        <HeroForm content={content.heroForm} />
      </div>
    </section>
  );
}

function HeroForm({ content }: { content: ContactUsContent["heroForm"] }) {
  return (
    <ServiceHeroForm
      title={content.heading}
      subtitle={content.description}
      serviceName="General Service"
      ctaText={content.submitLabel}
      formName="Service Hero Form"
      ctaLocation="Route Hero Section"
    />
  );
}

function GetInTouch({ content }: { content: ContactUsContent["getInTouch"] }) {
  const items = [
    "Tax consultation",
    "GST services",
    "Company registration",
    "Compliance support",
    "Business advisory",
  ];
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">{content.heading}</h2>
        <p className="mt-2 text-muted-foreground">{content.description}</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {items.map((t) => (
            <div key={t} className="p-4 rounded-xl border bg-brand/5 flex items-center justify-center text-sm font-medium text-ink">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 mr-2 shrink-0" /> {t}
            </div>
          ))}
        </div>
        <p className="mt-6 font-semibold text-ink">{content.closingText}</p>
      </div>
    </section>
  );
}

function ContactDetails({
  content,
  phone,
  email,
  address,
}: {
  content: ContactUsContent["contactDetails"];
  phone: string;
  email: string;
  address: string;
}) {
  const cards = [
    { icon: MapPin, title: content.addressLabel, lines: address.split("\n").filter(Boolean) },
    { icon: Phone, title: content.phoneLabel, lines: [phone], href: phoneHref(phone) },
    { icon: Mail, title: content.emailLabel, lines: [email], href: `mailto:${email}` },
    { icon: Clock, title: content.hoursLabel, lines: content.officeHours.split("\n").filter(Boolean) },
  ];
  return (
    <section className="py-14 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c) => {
            const Inner = (
              <>
                <div className="h-11 w-11 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-ink">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="text-sm text-muted-foreground mt-1">{l}</p>
                ))}
              </>
            );
            return c.href ? (
              <a key={c.title} href={c.href} className="p-6 rounded-2xl bg-white border hover:shadow-lg hover:-translate-y-0.5 transition-all block">
                {Inner}
              </a>
            ) : (
              <div key={c.title} className="p-6 rounded-2xl bg-white border">
                {Inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MapSection({ content }: { content: ContactUsContent["map"] }) {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <p className="text-center text-muted-foreground mt-2">{content.description}</p>
        <div className="mt-8 rounded-2xl overflow-hidden border shadow-sm aspect-[16/9]">
          <iframe
            title="Praveen J & Associates — Mumbai Office"
            src={content.embedUrl}
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        {content.directionsUrl && (
          <div className="mt-4 text-center">
            <a href={content.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              {content.linkLabel} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function QuickForm({ content }: { content: ContactUsContent["quickForm"] }) {
  return (
    <section className="py-14 bg-gradient-to-br from-brand/5 to-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink text-center">{content.heading}</h2>
        <p className="text-center text-muted-foreground mt-2">{content.description}</p>
        <div className="mt-8">
          <HeroForm content={content} />
        </div>
      </div>
    </section>
  );
}

function WhyContact() {
  const items = [
    "Experienced Chartered Accountants",
    "Fast response time",
    "Personalized solutions",
    "Affordable services",
    "Trusted by clients pan-India",
  ];
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink text-center">Why Contact Us</h2>
        <p className="text-center text-muted-foreground mt-2">Your business deserves expert guidance.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((t) => (
            <div key={t} className="p-4 rounded-xl border bg-emerald-50/50 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm text-ink">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoCan() {
  const items = [
    { icon: Users, t: "Individuals & salaried professionals" },
    { icon: Briefcase, t: "Business owners" },
    { icon: Sparkles, t: "Startups & entrepreneurs" },
    { icon: Building2, t: "Companies & LLPs" },
    { icon: BadgeCheck, t: "Freelancers & consultants" },
  ];
  return (
    <section className="py-14 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink text-center">Who Can Contact Us?</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {items.map(({ icon: Icon, t }) => (
            <div key={t} className="p-5 rounded-2xl bg-white border text-center">
              <Icon className="h-6 w-6 text-brand mx-auto" />
              <p className="mt-3 text-sm font-medium text-ink">{t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  const quotes = [
    "Very responsive and helpful.",
    "Got quick support for GST issues.",
    "Professional and reliable CA firm.",
  ];
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <div className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />)}
          <span className="ml-2 font-semibold text-ink">5/5 Client Rating</span>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-5">
          {quotes.map((q) => (
            <blockquote key={q} className="p-6 rounded-2xl border bg-brand/5 text-sm text-ink italic">
              “{q}”
            </blockquote>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
          <Link to="/consultation" className="rounded-full border px-4 py-2 hover:bg-muted">CA Consultation</Link>
          <Link to="/compliance" className="rounded-full border px-4 py-2 hover:bg-muted">Compliance Bundles</Link>
          <Link to="/income-tax" className="rounded-full border px-4 py-2 hover:bg-muted">Income Tax</Link>
          <Link to="/gst" className="rounded-full border px-4 py-2 hover:bg-muted">GST</Link>
          <Link to="/company-profile" className="rounded-full border px-4 py-2 hover:bg-muted">About Us</Link>
        </div>
      </div>
    </section>
  );
}

function FinalCTA({
  content,
  phone,
  whatsapp,
}: {
  content: ContactUsContent["finalCta"];
  phone: string;
  whatsapp: string;
}) {
  return (
    <section className="py-16 bg-gradient-to-br from-brand to-brand/80 text-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold">{content.heading}</h2>
        <p className="mt-3 text-white/90">{content.description}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={phoneHref(phone)} className="inline-flex items-center gap-2 rounded-xl bg-white text-brand px-6 py-3 font-semibold shadow-lg hover:bg-white/90 transition-all">
            <Phone className="h-4 w-4" /> {content.callCtaLabel}
          </a>
          <a href={whatsappHref(whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] text-white px-6 py-3 font-semibold hover:opacity-90 transition-all">
            <MessageCircle className="h-4 w-4" /> {content.whatsappCtaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

