import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Doctor Calendar Dashboard',
  description: 'A professional calendar dashboard for managing doctor appointments',
  keywords: ['doctor', 'calendar', 'appointments', 'medical', 'dashboard'],
  authors: [{ name: 'Doctor Calendar Team' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div id="root">
          {children}
        </div>
      </body>
    </html>
  );
}