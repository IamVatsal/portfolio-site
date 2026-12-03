import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Vatsal — Software Engineer',
  description: "Vatsal's Personal Portfolio Site — Web, AI & Systems Engineering",
};

const initScript = `
  (function() {
    try {
      var saved = localStorage.getItem('theme');
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      } else if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      }
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var seen = sessionStorage.getItem('portfolio_bootloader_v2_seen');
      if (!seen && !reduced) {
        document.documentElement.setAttribute('data-intro', 'pending');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body
        className={`${plusJakarta.variable} ${jetbrainsMono.variable} font-sans bg-[#F8FAFC] dark:bg-[#090B10] text-[#0F172A] dark:text-[#F1F5F9] antialiased selection:bg-[#2563EB] selection:text-white dark:selection:bg-[#3B82F6] transition-colors duration-300`}
      >
        <div
          aria-hidden="true"
          className="intro-ssr-shield fixed inset-0 z-[60] bg-[#F8FAFC] dark:bg-[#090B10]"
        />
        {children}
      </body>
    </html>
  );
}
