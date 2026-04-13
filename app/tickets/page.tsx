import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function TicketsPage() {
  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <section className="grid">
      <h1>Tickets</h1>
      <div className="card">
        <Link href="/tickets/new">+ Nuevo ticket</Link>
      </div>
      {tickets.length === 0 ? (
        <article className="card">No hay tickets registrados.</article>
      ) : (
        tickets.map((ticket) => (
          <article key={ticket.id} className="card">
            <strong>{ticket.title}</strong>
            <p>{ticket.description}</p>
            <small>
              Estado: {ticket.status} · Prioridad: {ticket.priority}
            </small>
          </article>
        ))
      )}
    </section>
  );
}
