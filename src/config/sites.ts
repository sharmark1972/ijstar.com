export interface SiteConfig {
  slug: string;
  domain: string;
  name: string;
  shortName: string;
  description: string;
  dbEnvVar: string;
  smtpUserEnvVar: string;
  smtpPassEnvVar: string;
  smtpFromEnvVar: string;
  r2BucketEnvVar: string;
  r2PublicUrlEnvVar: string;
  nextauthSecretEnvVar: string;
}

const sites: Record<string, SiteConfig> = {
  ijstar: {
    slug: 'ijstar',
    domain: 'ijstar.com',
    name: 'International Journal of Social Thought and Research',
    shortName: 'IJSTAR',
    description: 'Social Sciences and Research Publication',
    dbEnvVar: 'DATABASE_URL_IJSTAR',
    smtpUserEnvVar: 'SMTP_USER_IJSTAR',
    smtpPassEnvVar: 'SMTP_PASS_IJSTAR',
    smtpFromEnvVar: 'SMTP_FROM_IJSTAR',
    r2BucketEnvVar: 'R2_BUCKET_IJSTAR',
    r2PublicUrlEnvVar: 'R2_PUBLIC_URL_IJSTAR',
    nextauthSecretEnvVar: 'NEXTAUTH_SECRET_IJSTAR',
  },
};

const DEV_SITE_SLUG = 'ijstar';

export function getSiteConfig(slug: string): SiteConfig | null {
  return sites[slug] ?? null;
}

export function getSiteConfigByDomain(host: string): SiteConfig | null {
  const domain = host.split(':')[0];

  for (const site of Object.values(sites)) {
    if (site.domain === domain) return site;
  }

  if (domain === 'localhost' || domain === '127.0.0.1') {
    return sites[DEV_SITE_SLUG];
  }

  return null;
}

export function getAllSites(): SiteConfig[] {
  return Object.values(sites);
}
