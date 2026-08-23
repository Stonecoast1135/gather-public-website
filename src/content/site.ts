function configuredUrl(value: string | undefined) {
  const url = value?.trim();
  return url && /^https?:\/\//.test(url) ? url : undefined;
}

function configuredVercelUrl(value: string | undefined) {
  const hostname = value?.trim();

  if (!hostname || hostname.includes("://")) {
    return undefined;
  }

  try {
    return new URL(`https://${hostname}`).origin;
  } catch {
    return undefined;
  }
}

export const siteConfig = {
  siteUrl:
    configuredUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
    configuredVercelUrl(process.env.VERCEL_URL) ??
    configuredVercelUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL),
  appUrl: configuredUrl(process.env.NEXT_PUBLIC_GATHER_APP_URL),
  supportUrl: configuredUrl(process.env.NEXT_PUBLIC_GATHER_SUPPORT_URL),
  businessInterestUrl: configuredUrl(
    process.env.NEXT_PUBLIC_GATHER_BUSINESS_INTEREST_URL,
  ),
  organizationInterestUrl: configuredUrl(
    process.env.NEXT_PUBLIC_GATHER_ORGANIZATION_INTEREST_URL,
  ),
  schoolInterestUrl: configuredUrl(
    process.env.NEXT_PUBLIC_GATHER_SCHOOL_INTEREST_URL,
  ),
} as const;
