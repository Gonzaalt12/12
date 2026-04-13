import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function DashboardPage() {
  const [total, abiertos, cerrados] = await Promise.all([
    prisma.ticket.count(),
    prisma.ticket.count({ where: { status: 'OPEN' } }),
    prisma.ticket.count({ where: { status: 'CLOSED' } })
  ]);

  return (
    <section className="grid">
      <h1>Resumen de mesa de ayuda</h1>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <article className="card">
          <h2>Total</h2>
          <p>{total}</p>
        </article>
        <article className="card">
          <h2>Abiertos</h2>
          <p>{abiertos}</p>
        </article>
        <article className="card">
          <h2>Cerrados</h2>
          <p>{cerrados}</p>
        </article>
      </div>
      <div className="card">
        <p>Gestiona solicitudes internas y seguimiento del soporte técnico.</p>
        <Link href="/tickets/new">Registrar un nuevo ticket</Link>
      </div>
    </section>
  );
}
