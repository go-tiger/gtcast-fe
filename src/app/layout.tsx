import type { Metadata } from 'next';
import { Familjen_Grotesk, IBM_Plex_Sans, IBM_Plex_Sans_KR, JetBrains_Mono } from 'next/font/google';
import { SITE_NAME } from '@/shared/lib/site';
import '@/styles/globals.css';

const familjen = Familjen_Grotesk({
  variable: '--font-familjen',
  weight: ['500', '600'],
  subsets: ['latin'],
  display: 'swap',
});

const plex = IBM_Plex_Sans({
  variable: '--font-plex',
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
});

const plexKr = IBM_Plex_Sans_KR({
  variable: '--font-plex-kr',
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  variable: '--font-jetbrains',
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='ko' className={`${familjen.variable} ${plex.variable} ${plexKr.variable} ${jetbrains.variable}`}>
      <body>
        <a className='skip-link' href='#main'>
          본문 바로가기
        </a>
        {children}
      </body>
    </html>
  );
}
