import React from 'react';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LinkSphere - Link Intelligence Platform',
  description: 'Go beyond URL shortening. Optimize redirects, track timelines, analyze health indexes, and map traffic globally in 3D.',
  keywords: ['Link Intelligence', 'URL Shortener', '3D Globe Analytics', 'Celery Workers', 'Forecasting', 'SaaS Platform'],
  authors: [{ name: 'LinkSphere Engineering' }]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#08090a] text-gray-200 antialiased selection:bg-[#00f2fe]/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
