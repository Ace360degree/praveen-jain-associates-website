export interface LeadData {
    name: string;
    phone: string;
    email?: string;
    serviceName?: string;
    message?: string;

    sourceType: 'popup' | 'inline' | 'contact' | string;
    formName: string;
    ctaName?: string;
    ctaLocation?: string;
}

export const submitLead = async (data: LeadData) => {
    try {
        const searchParams = new URLSearchParams(window.location.search);

        // Attempt to store UTMs in session storage so they persist across pages
        const utms = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
        utms.forEach(utm => {
            if (searchParams.has(utm)) {
                sessionStorage.setItem(utm, searchParams.get(utm) || '');
            }
        });

        const payload = {
            ...data,
            pageTitle: document.title,
            pageUrl: window.location.href,
            pagePath: window.location.pathname,
            referrerUrl: document.referrer,

            utmSource: sessionStorage.getItem('utm_source') || '',
            utmMedium: sessionStorage.getItem('utm_medium') || '',
            utmCampaign: sessionStorage.getItem('utm_campaign') || '',
            utmTerm: sessionStorage.getItem('utm_term') || '',
            utmContent: sessionStorage.getItem('utm_content') || '',
            service_name: data.serviceName,
            source_type: data.sourceType,
            form_name: data.formName,
            cta_name: data.ctaName,
            cta_location: data.ctaLocation,
            page_title: document.title,
            page_url: window.location.href,
            page_path: window.location.pathname,
            referrer_url: document.referrer,
            utm_source: sessionStorage.getItem('utm_source') || '',
            utm_medium: sessionStorage.getItem('utm_medium') || '',
            utm_campaign: sessionStorage.getItem('utm_campaign') || '',
            utm_term: sessionStorage.getItem('utm_term') || '',
            utm_content: sessionStorage.getItem('utm_content') || '',
        };

        const API_BASE = import.meta.env.VITE_CMS_API_URL || 'http://localhost:5001/api';

        const response = await fetch(`${API_BASE}/enquiries`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        return { success: response.ok, ...result };
    } catch (error) {
        console.error("Lead submission failed:", error);
        return { success: false, message: "Submission failed due to a network error." };
    }
};
