import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'DORO — Discover what’s around you', template: '%s | DORO' },
  description: 'Discover remarkable places, local favorites and offers around you with DORO.',
  applicationName: 'DORO',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
