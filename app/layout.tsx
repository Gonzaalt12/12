import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mesa de Ayuda',
  description: 'Sistema corporativo de gestión de tickets'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <div className="shell">
          <aside className="sidebar">
            <div className="brand">Mesa de Ayuda</div>
            <div className="subtitle">Portal de soporte corporativo</div>
            <nav className="nav" aria-label="principal">
              <Link href="/">Resumen</Link>
              <Link href="/tickets">Tickets</Link>
              <Link href="/tickets/new">Crear ticket</Link>
            </nav>
          </aside>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
