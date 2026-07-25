import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ensino IBZS - Igreja Batista Zona Sul',
  description: 'Aplicativo de gestão de ensino, turmas, presenças e materiais da Igreja Batista Zona Sul.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="antialiased bg-ibzs-bg text-gray-900 selection:bg-ibzs-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
