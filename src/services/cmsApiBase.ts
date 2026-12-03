const configuredApiBase = import.meta.env.VITE_CMS_API_URL?.trim().replace(/\/+$/, "");

if (import.meta.env.PROD) {
  if (!configuredApiBase) {
    throw new Error("VITE_CMS_API_URL must be configured for production deployments.");
  }

  let parsedApiBase: URL;
  try {
    parsedApiBase = new URL(configuredApiBase);
  } catch {
    throw new Error("VITE_CMS_API_URL must be an absolute HTTPS URL ending in /api.");
  }

  if (
    parsedApiBase.protocol !== "https:" ||
    !parsedApiBase.pathname.replace(/\/+$/, "").endsWith("/api") ||
    parsedApiBase.username ||
    parsedApiBase.password ||
    ["localhost", "127.0.0.1", "::1"].includes(parsedApiBase.hostname.toLowerCase()) ||
    parsedApiBase.search ||
    parsedApiBase.hash
  ) {
    throw new Error("VITE_CMS_API_URL must be an absolute HTTPS URL ending in /api.");
  }
}

export const CMS_API_BASE = configuredApiBase || "http://localhost:5001/api";
