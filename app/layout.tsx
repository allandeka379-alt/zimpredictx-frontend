import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ZimPredictX | Prediction Markets by Beula Bet',
  description: 'Trade on Zimbabwe and global prediction markets. Powered by Beula Bet.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#0d1117] text-white antialiased" style={{ fontFamily: 'DM Sans, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
