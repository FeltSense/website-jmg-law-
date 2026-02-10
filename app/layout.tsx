import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JMG Law Group',
  description: 'Experienced legal representation you can trust, serving Miami Beach with personalized attention and proven results',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
