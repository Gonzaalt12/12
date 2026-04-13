import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return NextResponse.json(tickets);
}

export async function POST(request: Request) {
  const body = await request.json();

  const ticket = await prisma.ticket.create({
    data: {
      title: String(body.title ?? ''),
      description: String(body.description ?? ''),
      priority: body.priority === 'LOW' || body.priority === 'HIGH' ? body.priority : 'MEDIUM'
    }
  });

  return NextResponse.json(ticket, { status: 201 });
}
