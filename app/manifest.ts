import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return { name: 'Zunoon Ali — Portfolio', short_name: 'Zunoon', description: 'Full stack developer portfolio', start_url: '/', display: 'standalone', background_color: '#11100e', theme_color: '#c8662d', icons: [{ src: '/assets/logo.png', sizes: 'any', type: 'image/png' }] };
}
