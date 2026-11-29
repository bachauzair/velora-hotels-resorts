import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/guest/dashboard'],
    },
    sitemap: 'https://velorahotels.com/sitemap.xml',
  };
}

