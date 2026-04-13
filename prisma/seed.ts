import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.ticket.createMany({
    data: [
      {
        title: 'No funciona el correo corporativo',
        description: 'Usuarios del área comercial no pueden enviar correos externos.',
        priority: 'HIGH'
      },
      {
        title: 'Solicitud de acceso VPN',
        description: 'Nueva colaboradora requiere acceso remoto para iniciar onboarding.',
        priority: 'MEDIUM'
      }
    ]
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
