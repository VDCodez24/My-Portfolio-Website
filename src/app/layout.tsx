import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vanshaj Dudhe | CSE Undergraduate & Aspiring AI/ML Engineer',
  description:
    'Personal portfolio of Vanshaj VijayKumar Dudhe — Computer Science Engineering undergraduate at GCOEN exploring Artificial Intelligence, Machine Learning, and software engineering.',
  openGraph: {
    title: 'Vanshaj Dudhe | CSE Undergraduate & Aspiring AI/ML Engineer',
    description:
      'Building intelligent systems, exploring artificial intelligence and transforming technical ideas into meaningful products.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
