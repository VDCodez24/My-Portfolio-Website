import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sefirah Castle — Entrance & Grand Hall',
  description:
    'Interactive 3D architectural entrance to Sefirah Castle and its interior Grand Hall.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
