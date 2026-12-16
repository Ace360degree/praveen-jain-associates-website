# Praveen Jain & Associates – Official Website

The official public-facing website of **Praveen Jain & Associates**, designed to showcase professional services, provide business information, and generate client enquiries.

The website uses a dynamic content management system (CMS), allowing administrators to manage website pages and content through a separate admin application.

## Key Features

- Dynamic website pages powered by CMS content
- Reusable page sections and content blocks
- Service and business information pages
- Blog and informational content
- Contact and lead enquiry functionality
- Responsive design for desktop, tablet, and mobile devices

## Technology Stack

- React
- TypeScript
- Vite
- CMS API integration

## Project Structure

```text
src/
├── components/       # Reusable UI components
├── routes/           # Website routes and dynamic pages
├── services/         # CMS API integration
└── ...
```

## CMS Integration

This website retrieves dynamic page content from the backend API provided by the **Praveen Jain & Associates Admin Panel**.

The fixed `/terms-and-conditions` route loads the published Terms & Conditions CMS content while preserving the existing legal-page layout. If CMS content is unavailable or invalid, the route shows the current Terms & Conditions copy as a fallback. The fixed `/disclaimer` route and `/company-policies` route similarly load their published CMS copy while retaining the existing page layouts and static content fallbacks. Policy-card links on Company Policies continue to point to their existing policy routes.

The fixed `/contact-us` route loads the published `contact-us` CMS page and the public contact settings (`contact_phone`, `whatsapp_number`, `contact_email`, and `office_address`). The fixed `/privacy-policy` route can load the published `privacy-policy` page content while retaining its current layout; a draft, missing, invalid, or unavailable CMS page uses the existing static policy content. The `/photos-videos` route displays published gallery media from CMS or falls back to images already bundled with the Website and its existing introduction video. The `/consultation` hub route loads editable published CMS copy while retaining its current section layout and callback form; draft, missing, invalid, or unavailable CMS content uses the existing static page. Consultation service-detail pages remain code-managed. Gallery media is referenced by URL; no upload storage is configured. All Website WhatsApp links, including page-specific CTAs and prefilled messages, use the public `whatsapp_number` setting and fall back to the existing number when settings are unavailable. Existing fallback content, layout, and Contact Us lead forms remain in place.

Footer social links (LinkedIn, Instagram, Facebook, and YouTube) use the approved public `social_*_url` settings; unset or invalid profiles are omitted. These profile links and the public `whatsapp_number` are edited in Admin Global Site Settings.

### Production CMS API configuration

This React website does not connect directly to MySQL. Configure `VITE_CMS_API_URL` in the Vercel Preview and Production environments to the deployed Admin API URL ending in `/api`, for example `https://<admin-api-domain>/api`. Vite embeds this value in browser bundles at build time; the SSR runtime also checks its server environment. Both Preview and Production require an absolute HTTPS URL and stop with a clear configuration error if it is missing or invalid. The CMS API must be reachable without a Vercel login redirect for the Website's public requests. Never place database credentials or API bypass tokens in this frontend project. Local Vite development alone defaults to `http://localhost:5001/api`.

Set this variable on the **Website's** Vercel project, not only on the Admin project, and ensure its Preview scope includes `feature/new-website-deployment` (including any branch-specific override). For Preview, point it to the Admin branch's public deployment URL with `/api` appended. Vercel environment changes do not update deployments that have already been built; redeploy after changing the value. If a deployment returns an SSR 500, inspect its Runtime Logs for `[ssr] Server entry failed` and the underlying CMS API configuration error.

## Related Repositories

- Admin Panel – `praveen-jain-associates-admin`
- TDS Website – `tds-on-property`
- ROC Website – `roc-registration-services`
- ITR Website – `itr-tax-filing`

## Purpose

This repository contains the source code for the main public website. CMS administration and content management are handled through the separate admin application.
