import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Phone, Menu, X, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { CONSULTATION_SERVICES } from "@/data/consultationServices";
import { COMPLIANCE_BUNDLES } from "@/data/compliancePackages";
import { ConsultationModal } from "@/components/site/ConsultationModal";
import { HEADER_MENU } from "@/data/navigationMenu";
import { getCMSPageSectionHref, type CMSPageSectionId } from "@/data/cmsPageSections";
import { DEFAULT_PUBLIC_BRANDING_SETTINGS } from "@/types/branding";
import { useCMSPublicSettings } from "@/hooks/useCMSPublicSettings";
import { useCMSSectionPages } from "@/hooks/useCMSSectionPages";
function Link({ to, params, ...props }: { to: string; params?: Record<string, string | number>;[key: string]: any }) {
  let href = to;
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      href = href.replace("$" + key, String(value));
    }
  }
  return <a href={href} {...props} />;
}

const HEADER_SECTION_IDS: Record<string, CMSPageSectionId> = {
  "Income Tax": "income-tax",
  GST: "gst",
  "TDS & TCS": "tds-tcs",
  "Accounting & Audit": "accounting-audit",
  "Bank Loan": "bank-loan",
  "MCA / ROC": "mca-roc",
  Registrations: "registrations",
};

/* ─── Desktop mega-flyout item ──────────────────────────────────────────── */
function DesktopMenuItem({ entry, isRightSide }: { entry: typeof HEADER_MENU[0]; isRightSide?: boolean }) {
  const [activeGroup, setActiveGroup] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveGroup(null), 150);
  };

  return (
    <div
      className="relative group"
      onMouseLeave={handleMouseLeave}
      onMouseEnter={clearTimer}
    >
      <Link
        to={entry.href as any}
        className="px-2.5 xl:px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand rounded-md transition-colors inline-flex items-center gap-1 shrink-0"
      >
        {entry.title} <ChevronDown className="h-3.5 w-3.5" />
      </Link>

      {/* Level-2 dropdown */}
      <div className={`absolute top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 ${isRightSide ? "right-0" : "left-0"}`}
        style={{ width: "260px" }}
      >
        <div className="bg-background border rounded-xl shadow-lg overflow-visible">
          {/* "All …" link */}
          <Link
            to={entry.href as any}
            className="block px-4 py-2.5 text-sm font-semibold text-brand hover:bg-brand-light border-b"
          >
            All {entry.title} Services →
          </Link>

          {/* Groups */}
          {entry.groups.map((group, gi) => (
            <div
              key={gi}
              className="relative"
              onMouseEnter={() => { clearTimer(); setActiveGroup(gi); }}
            >
              <Link
                to={group.href as any}
                className={`flex items-center justify-between px-4 py-2.5 text-sm text-foreground/80 hover:bg-muted hover:text-brand transition-colors ${activeGroup === gi ? "bg-muted text-brand" : ""}`}
              >
                <span className="truncate pr-2">{group.title}</span>
                {group.items.length > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
              </Link>

              {/* Level-3 flyout */}
              {group.items.length > 0 && activeGroup === gi && (
                <div
                  className={`absolute top-0 z-50 ${isRightSide ? "right-full mr-1" : "left-full ml-1"}`}
                  style={{ width: "230px" }}
                  onMouseEnter={() => { clearTimer(); setActiveGroup(gi); }}
                >
                  <div className="bg-background border rounded-xl shadow-lg overflow-hidden">
                    {group.items.map((item, ii) => (
                      <Link
                        key={ii}
                        to={item.href as any}
                        className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-brand transition-colors truncate"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Mobile accordion item ─────────────────────────────────────────────── */
function MobileMenuItem({
  entry,
  onClose,
}: {
  entry: typeof HEADER_MENU[0];
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<number | null>(null);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-2.5 text-sm font-medium border-b flex items-center justify-between"
      >
        {entry.title}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="pl-3 border-b">
          <Link
            to={entry.href as any}
            onClick={onClose}
            className="block py-2 text-sm font-semibold text-brand"
          >
            All {entry.title} Services
          </Link>

          {entry.groups.map((group, gi) => (
            <div key={gi}>
              <button
                onClick={() => setOpenGroup(openGroup === gi ? null : gi)}
                className="w-full py-2 text-sm flex items-center justify-between text-foreground/80"
              >
                <Link
                  to={group.href as any}
                  onClick={onClose}
                  className="hover:text-brand flex-1 text-left truncate pr-2"
                >
                  {group.title}
                </Link>
                {group.items.length > 0 && (
                  <ChevronDown className={`h-3.5 w-3.5 ml-1 transition-transform shrink-0 ${openGroup === gi ? "rotate-180" : ""}`} />
                )}
              </button>

              {group.items.length > 0 && openGroup === gi && (
                <div className="pl-3 pb-1">
                  {group.items.map((item, ii) => (
                    <Link
                      key={ii}
                      to={item.href as any}
                      onClick={onClose}
                      className="block py-1.5 text-xs text-muted-foreground hover:text-brand truncate"
                    >
                      • {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Main Header ───────────────────────────────────────────────────────── */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [compOpen, setCompOpen] = useState(false);
  const { data: publicSettings } = useCMSPublicSettings();
  const { data: cmsSectionPages = [] } = useCMSSectionPages();
  const branding = publicSettings?.branding ?? DEFAULT_PUBLIC_BRANDING_SETTINGS;
  const headerMenu = HEADER_MENU.map((entry) => {
    const section = HEADER_SECTION_IDS[entry.title];
    if (!section) return entry;
    return {
      ...entry,
      groups: [
        ...entry.groups,
        ...cmsSectionPages
          .filter((page) => page.section === section)
          .map((page) => ({
            title: page.title,
            href: getCMSPageSectionHref(page.section, page.slug),
            items: [],
          })),
      ],
    };
  });
  const consultationPages = cmsSectionPages.filter((page) => page.section === "consultation");
  const compliancePages = cmsSectionPages.filter((page) => page.section === "compliance");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-md shadow-card py-2" : "bg-background/70 backdrop-blur-sm py-3"
        }`}
    >
      <div className="container mx-auto px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <a href="/" aria-label={branding.site_name} className="flex items-center gap-2 shrink-0">
          <img
            src={branding.site_logo_url || logo}
            alt={branding.site_name}
            className="transition-all object-contain max-w-full h-[var(--header-logo-mobile-height)] sm:h-[var(--header-logo-height)]"
            style={{
              "--header-logo-height": `${scrolled ? branding.header_logo_scrolled_height : branding.header_logo_height}px`,
              "--header-logo-mobile-height": `${scrolled ? branding.header_logo_scrolled_mobile_height : branding.header_logo_mobile_height}px`,
              maxWidth: `${branding.header_logo_max_width}px`,
            } as CSSProperties}
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-wrap">
          {headerMenu.map((entry, idx) => (
            <DesktopMenuItem key={entry.title} entry={entry} isRightSide={idx >= headerMenu.length - 3} />
          ))}

          {/* Consultation dropdown (existing) */}
          <div className="relative group">
            <Link
              to="/consultation"
              className="px-2.5 xl:px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand rounded-md transition-colors inline-flex items-center gap-1"
            >
              Consultation <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all w-72 z-50">
              <div className="bg-background border rounded-xl shadow-lg overflow-hidden">
                <Link to="/consultation" className="block px-4 py-2.5 text-sm font-semibold text-brand hover:bg-brand-light border-b">
                  All Consultation Services →
                </Link>
                {CONSULTATION_SERVICES.map((s) => (
                  <Link key={s.slug} to="/consultation/$slug" params={{ slug: s.slug }} className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-brand transition-colors truncate">
                    {s.title}
                  </Link>
                ))}
                {consultationPages.map((page) => (
                  <Link key={page.id} to={getCMSPageSectionHref(page.section, page.slug)} className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-brand transition-colors truncate">
                    {page.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Compliance dropdown (existing) */}
          <div className="relative group">
            <Link
              to="/compliance"
              className="px-2.5 xl:px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand rounded-md transition-colors inline-flex items-center gap-1"
            >
              Compliance <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all w-72 z-50">
              <div className="bg-background border rounded-xl shadow-lg overflow-hidden">
                <Link to="/compliance" className="block px-4 py-2.5 text-sm font-semibold text-brand hover:bg-brand-light border-b">
                  All Compliance Bundles →
                </Link>
                {COMPLIANCE_BUNDLES.map((s) => (
                  <Link key={s.slug} to="/compliance/$slug" params={{ slug: s.slug }} className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-brand transition-colors truncate">
                    {s.title}
                  </Link>
                ))}
                {compliancePages.map((page) => (
                  <Link key={page.id} to={getCMSPageSectionHref(page.section, page.slug)} className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-brand transition-colors truncate">
                    {page.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* CTA area */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a href="tel:+918169887643" className="hidden sm:flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-brand-light hover:bg-primary/10 transition">
            <Phone className="h-4 w-4 text-brand" />
          </a>
          <ConsultationModal>
            <button className="inline-flex h-8 sm:h-9 md:h-10 items-center rounded-full bg-gradient-red px-2.5 xs:px-3.5 sm:px-5 text-[11px] xs:text-xs sm:text-sm font-semibold text-white shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer shrink-0">
              <span className="hidden xs:inline">Book </span>Consultation
            </button>
          </ConsultationModal>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 inline-flex items-center justify-center rounded-md hover:bg-muted shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t bg-background max-h-[80vh] overflow-y-auto">
          <div className="container mx-auto px-4 py-3 flex flex-col">
            {headerMenu.map((entry) => (
              <MobileMenuItem key={entry.title} entry={entry} onClose={() => setMobileOpen(false)} />
            ))}

            {/* Consultation mobile */}
            <button
              onClick={() => setConsultOpen(!consultOpen)}
              className="py-2.5 text-sm font-medium border-b flex items-center justify-between"
            >
              Consultation <ChevronDown className={`h-4 w-4 transition-transform ${consultOpen ? "rotate-180" : ""}`} />
            </button>
            {consultOpen && (
              <div className="pl-3 border-b">
                <Link to="/consultation" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-brand">All Consultation Services</Link>
                {CONSULTATION_SERVICES.map((s) => (
                  <Link key={s.slug} to="/consultation/$slug" params={{ slug: s.slug }} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-foreground/80">
                    {s.title}
                  </Link>
                ))}
                {consultationPages.map((page) => (
                  <Link key={page.id} to={getCMSPageSectionHref(page.section, page.slug)} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-foreground/80">
                    {page.title}
                  </Link>
                ))}
              </div>
            )}

            {/* Compliance mobile */}
            <button
              onClick={() => setCompOpen(!compOpen)}
              className="py-2.5 text-sm font-medium border-b flex items-center justify-between"
            >
              Compliance <ChevronDown className={`h-4 w-4 transition-transform ${compOpen ? "rotate-180" : ""}`} />
            </button>
            {compOpen && (
              <div className="pl-3 border-b">
                <Link to="/compliance" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-brand">All Compliance Bundles</Link>
                {COMPLIANCE_BUNDLES.map((s) => (
                  <Link key={s.slug} to="/compliance/$slug" params={{ slug: s.slug }} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-foreground/80">
                    {s.title}
                  </Link>
                ))}
                {compliancePages.map((page) => (
                  <Link key={page.id} to={getCMSPageSectionHref(page.section, page.slug)} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-foreground/80">
                    {page.title}
                  </Link>
                ))}
              </div>
            )}

            <ConsultationModal>
              <button onClick={() => setMobileOpen(false)} className="mt-3 w-full inline-flex h-10 sm:h-11 items-center justify-center rounded-full bg-gradient-red px-5 text-xs sm:text-sm font-semibold text-white cursor-pointer">
                Book Consultation
              </button>
            </ConsultationModal>
          </div>
        </div>
      )}
    </header>
  );
}
