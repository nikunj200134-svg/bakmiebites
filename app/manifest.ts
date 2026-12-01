import type { MetadataRoute } from 'next';
import { BRAND_NAME } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_NAME} | Small-Batch Gourmet Popcorn`,
    short_name: BRAND_NAME,
    description:
      'Handcrafted small-batch gourmet popcorn made at home in India with whole-grain Non-GMO corn and edible sunflower oil.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#FFC800',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
