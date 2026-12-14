type RuntimeProcess = {
  env?: Record<string, string | undefined>;
};

const runtimeProcess = import.meta.env.SSR
  ? (globalThis as typeof globalThis & { process?: RuntimeProcess }).process
  : undefined;
const runtimeApiBase = runtimeProcess?.env?.VITE_CMS_API_URL?.trim();
const configuredApiBase = (runtimeApiBase || import.meta.env.VITE_CMS_API_URL?.trim())?.replace(
  /\/+$/,
  "",
);
const isVercelRuntime = Boolean(runtimeProcess?.env?.VERCEL || runtimeProcess?.env?.VERCEL_ENV);

if (!configuredApiBase && (!import.meta.env.DEV || isVercelRuntime)) {
  throw new Error(
    "[cms] VITE_CMS_API_URL is missing from this production/Preview build. Configure a public HTTPS CMS API URL ending in /api in Vercel.",
  );
}

if (configuredApiBase && !import.meta.env.DEV) {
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

export const getCMSApiEndpoint = (endpoint: string): URL => {
  const url = new URL(`${CMS_API_BASE}/${endpoint.replace(/^\/+/, "")}`);
  console.info(`[cms] Request target: ${url.hostname}${url.pathname}`);
  return url;
};
