export const siteConfig = {
  name: "EstateVoxa CRM",
  tagline: "The mobile-first CRM built for real estate sales teams",
  description:
    "Manage leads, automate call bridges, share properties, track follow-ups, and grow your real estate business — all from your phone.",
  crmUrl:
    process.env.NEXT_PUBLIC_CRM_URL ??
    "https://real-estate-crm-six-rho.vercel.app",
};

export function crmPath(path: string) {
  const base = siteConfig.crmUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
