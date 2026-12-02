import type { AnchorHTMLAttributes } from "react";
import { useCMSPublicSettings } from "@/hooks/useCMSPublicSettings";

export const DEFAULT_WHATSAPP_NUMBER = "918169887643";

export function usePublicWhatsAppNumber() {
  const { data } = useCMSPublicSettings();
  return data?.contact.whatsapp_number;
}

export function buildWhatsAppHref(href: string, configuredNumber?: string) {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }

  if (url.protocol !== "https:" || !["wa.me", "api.whatsapp.com"].includes(url.hostname)) {
    return href;
  }

  const digits = (configuredNumber || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");
  const number = digits.length >= 7 && digits.length <= 15 ? digits : DEFAULT_WHATSAPP_NUMBER;

  if (url.hostname === "wa.me") {
    url.pathname = `/${number}`;
  } else {
    url.searchParams.set("phone", number);
  }

  return url.toString();
}

export function WhatsAppLink({
  href,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const whatsappNumber = usePublicWhatsAppNumber();
  const managedHref = href ? buildWhatsAppHref(href, whatsappNumber) : undefined;

  return <a {...props} href={managedHref} />;
}
