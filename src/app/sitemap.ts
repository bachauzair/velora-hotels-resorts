import { MetadataRoute } from 'next';
import { initialRoomTypes } from '@/data/seedData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://velorahotels.com';

  const roomUrls = initialRoomTypes.map((room) => ({
    url: `${baseUrl}/rooms/${room.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const staticUrls = [
    '',
    '/rooms',
    '/experiences',
    '/dining',
    '/offers',
    '/gallery',
    '/about',
    '/contact',
    '/lookup',
    '/book',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: path === '' ? 1.0 : 0.7,
  }));

  return [...staticUrls, ...roomUrls];
}

