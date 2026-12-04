import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { Phone, Mail, MapPin, MessageCircle, Linkedin, Instagram, Facebook, Youtube } from "lucide-react";
import type { CSSProperties } from "react";
import logo from "@/assets/logo.png";
import { DEFAULT_PUBLIC_BRANDING_SETTINGS } from "@/types/branding";
import { useCMSPublicSettings } from "@/hooks/useCMSPublicSettings";

const DEFAULT_PHONE = "+91 8169887643";
const DEFAULT_WHATSAPP = "918169887643";
const DEFAULT_EMAIL = "pjain4069@gmail.com";
const DEFAULT_ADDRESS = "First Floor, Office no. 19, Evershine Mall, New Link Rd, Malad West, Mumbai 400064.";

function usePublicContactSettings() {
  const { data } = useCMSPublicSettings();
  return data?.contact ?? {};
}

function Link({ to, params, ...props }: { to: string; params?: Record<string, string | number>; [key: string]: any }) {
  let href = to;
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      href = href.replace("$" + key, String(value));
    }
  }
  return <a href={href} {...props} />;
}

export function Footer() {
  const settings = usePublicContactSettings();
  const { data: publicSettings } = useCMSPublicSettings();
  const branding = publicSettings?.branding ?? DEFAULT_PUBLIC_BRANDING_SETTINGS;

  return (
    <footer className="bg-ink text-white pt-12 sm:pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center rounded-2xl bg-white px-4 py-3 shadow-sm">
              <img
                src={branding.footer_logo_url || branding.site_logo_url || logo}
                alt={branding.site_name}
                className="max-w-full object-contain h-[var(--footer-logo-mobile-height)] sm:h-[var(--footer-logo-height)]"
                style={{
                  "--footer-logo-height": `${branding.footer_logo_height}px`,
                  "--footer-logo-mobile-height": `${branding.footer_logo_mobile_height}px`,
                  maxWidth: `${branding.footer_logo_max_width}px`,
                } as CSSProperties}
              />
            </div>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-white/70 max-w-sm">
              Trusted Chartered Accountants helping businesses and individuals with tax, GST, MCA and financial compliance across India.
            </p>
            {publicSettings && (
              <div className="mt-5 flex gap-2">
                {([
                  { name: "LinkedIn", Icon: Linkedin, href: publicSettings.social.linkedin },
                  { name: "Instagram", Icon: Instagram, href: publicSettings.social.instagram },
                  { name: "Facebook", Icon: Facebook, href: publicSettings.social.facebook },
                  { name: "YouTube", Icon: Youtube, href: publicSettings.social.youtube },
                ] as const)
                  .filter(({ href }) => href !== "")
                  .map(({ name, Icon, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      className="h-9 w-9 rounded-full bg-white/10 hover:bg-brand flex items-center justify-center transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
              </div>
            )}
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {([
              {
                h: "Services", items: [
                  { label: "Income Tax", to: "/income-tax" },
                  { label: "GST", to: "/gst" },
                  { label: "TDS & TCS", to: "/tds-tcs" },
                  { label: "MCA / ROC", to: "/mca" },
                  { label: "Registrations", to: "/registrations" },
                  { label: "Accounting", to: "/accounting-audit-services" },
                ]
              },
              {
                h: "About", items: [
                  { label: "Company Profile", to: "/company-profile" },
                  { label: "Photos & Videos", to: "/photos-videos" },
                  { label: "Contact", to: "/contact-us" },
                  { label: "Consultation", to: "/consultation" },
                  { label: "Compliance", to: "/compliance" },
                ]
              },
              {
                h: "Resources", items: [
                  { label: "Blog", to: "/blog" },
                  { label: "Bank Loan Docs", to: "/bank-loan" },
                  { label: "Full Packages", to: "/our-full-packages-services" },
                ]
              },
              {
                h: "Policies", items: [
                  { label: "Privacy Policy", to: "/privacy-policy" },
                  { label: "Terms & Conditions", to: "/terms-and-conditions" },
                  { label: "Disclaimer", to: "/disclaimer" },
                  { label: "Company Policies", to: "/company-policies" },
                ]
              },
            ] as const).map(col => (
              <div key={col.h}>
                <h4 className="font-display font-semibold text-sm sm:text-base mb-3">{col.h}</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-white/70">
                  {col.items.map(i => (
                    <li key={i.label}>
                      <Link to={i.to} className="hover:text-white transition-colors block truncate">{i.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 sm:mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-white/80">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-brand shrink-0" />
            <span>{settings.contact_phone || DEFAULT_PHONE}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-brand shrink-0" />
            <span className="truncate">{settings.contact_email || DEFAULT_EMAIL}</span>
          </div>
          <div className="flex items-start sm:items-center gap-2 sm:justify-end">
            <MapPin className="h-4 w-4 text-brand shrink-0 mt-0.5 sm:mt-0" />
            <span className="leading-relaxed whitespace-pre-line text-xs sm:text-sm">
              {settings.office_address || DEFAULT_ADDRESS}
            </span>
          </div>
        </div>
        <div className="mt-6 sm:mt-8 text-center text-[11px] sm:text-xs text-white/50">
          © {new Date().getFullYear()} {branding.site_name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  const settings = usePublicContactSettings();

  return (
    <WhatsAppLink
      href={`https://wa.me/${(settings.whatsapp_number || DEFAULT_WHATSAPP).replace(/\D/g, "")}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
    </WhatsAppLink>
  );
}
