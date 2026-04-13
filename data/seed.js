const sedes = [
  { id: 'SDE-01', nombre: 'Casa Matriz - Bogotá', ciudad: 'Bogotá', pais: 'Colombia' },
  { id: 'SDE-02', nombre: 'Sucursal Chapinero', ciudad: 'Bogotá', pais: 'Colombia' },
  { id: 'SDE-03', nombre: 'Sede Medellín Centro', ciudad: 'Medellín', pais: 'Colombia' },
  { id: 'SDE-04', nombre: 'Sede Cali Norte', ciudad: 'Cali', pais: 'Colombia' },
  { id: 'SDE-05', nombre: 'Sede Barranquilla', ciudad: 'Barranquilla', pais: 'Colombia' },
  { id: 'SDE-06', nombre: 'Sede Lima Miraflores', ciudad: 'Lima', pais: 'Perú' },
  { id: 'SDE-07', nombre: 'Sede Quito La Carolina', ciudad: 'Quito', pais: 'Ecuador' },
  { id: 'SDE-08', nombre: 'Sede CDMX Reforma', ciudad: 'Ciudad de México', pais: 'México' }
];

const supervisors = [
  { id: 'USR-001', nombre: 'Laura Pineda', email: 'supervisor1@demo.local', password: 'Demo1234!', rol: 'supervisor', sedeId: 'SDE-01' },
  { id: 'USR-002', nombre: 'Carlos Mejía', email: 'supervisor2@demo.local', password: 'Demo1234!', rol: 'supervisor', sedeId: 'SDE-03' },
  { id: 'USR-003', nombre: 'Anaïs Romero', email: 'supervisor3@demo.local', password: 'Demo1234!', rol: 'supervisor', sedeId: 'SDE-06' }
];

const agents = [
  { id: 'USR-004', nombre: 'Mario Cárdenas', email: 'agente1@demo.local', password: 'Demo1234!', rol: 'agente', sedeId: 'SDE-01' },
  { id: 'USR-005', nombre: 'Daniela Solís', email: 'agente2@demo.local', password: 'Demo1234!', rol: 'agente', sedeId: 'SDE-02' },
  { id: 'USR-006', nombre: 'Iván Trujillo', email: 'agente3@demo.local', password: 'Demo1234!', rol: 'agente', sedeId: 'SDE-03' },
  { id: 'USR-007', nombre: 'Valeria Ortiz', email: 'agente4@demo.local', password: 'Demo1234!', rol: 'agente', sedeId: 'SDE-04' },
  { id: 'USR-008', nombre: 'Sofía Núñez', email: 'agente5@demo.local', password: 'Demo1234!', rol: 'agente', sedeId: 'SDE-06' },
  { id: 'USR-009', nombre: 'Julián Rojas', email: 'agente6@demo.local', password: 'Demo1234!', rol: 'agente', sedeId: 'SDE-08' }
];

const clientes = [
  ['USR-010', 'María Gómez', 'SDE-01'],
  ['USR-011', 'Pedro Salazar', 'SDE-01'],
  ['USR-012', 'Camila Herrera', 'SDE-02'],
  ['USR-013', 'Diego Londoño', 'SDE-03'],
  ['USR-014', 'Rocío Calderón', 'SDE-03'],
  ['USR-015', 'Luis Ávila', 'SDE-04'],
  ['USR-016', 'Natalia Pérez', 'SDE-05'],
  ['USR-017', 'Andrés Benavides', 'SDE-06'],
  ['USR-018', 'Tatiana Velasco', 'SDE-06'],
  ['USR-019', 'Miguel Torres', 'SDE-07'],
  ['USR-020', 'Paula Contreras', 'SDE-08']
].map(([id, nombre, sedeId], idx) => ({
  id,
  nombre,
  email: `usuario${idx + 1}@demo.local`,
  password: 'Demo1234!',
  rol: 'usuario',
  sedeId
}));

const users = [...supervisors, ...agents, ...clientes];

const categorias = ['Acceso', 'Hardware', 'Software', 'Red', 'Facturación'];
const prioridades = ['baja', 'media', 'alta', 'urgente'];
const asuntos = [
  'No puedo ingresar al CRM',
  'La impresora del piso 2 no responde',
  'VPN se desconecta cada 10 minutos',
  'Error al cargar reporte mensual',
  'Solicitud de nuevo usuario para practicante',
  'Actualización pendiente de antivirus',
  'No llega correo de recuperación',
  'Caída intermitente de internet en sala de ventas',
  'Factura duplicada en portal',
  'Pantalla azul al iniciar equipo'
];

function generateTickets() {
  const tickets = [];
  const total = 42;
  for (let i = 1; i <= total; i += 1) {
    const requester = clientes[i % clientes.length];
    const sede = sedes[i % sedes.length];
    const categoria = categorias[i % categorias.length];
    const prioridad = prioridades[i % prioridades.length];
    const estado = i % 7 === 0 ? 'closed' : i % 5 === 0 ? 'resolved' : i % 2 === 0 ? 'assigned' : 'open';
    const agente = estado === 'open' ? null : agents[i % agents.length].id;
    tickets.push({
      id: `TCK-${String(i).padStart(4, '0')}`,
      titulo: asuntos[i % asuntos.length],
      descripcion: `Caso ${i}: ${asuntos[(i + 2) % asuntos.length].toLowerCase()} en ${sede.nombre}.`,
      categoria,
      prioridad,
      estado,
      sedeId: sede.id,
      requesterId: requester.id,
      assignedTo: agente,
      createdAt: `2026-03-${String((i % 28) + 1).padStart(2, '0')}T10:${String(i % 60).padStart(2, '0')}:00Z`,
      updatedAt: `2026-04-${String((i % 12) + 1).padStart(2, '0')}T14:${String((i * 3) % 60).padStart(2, '0')}:00Z`,
      resolution: estado === 'resolved' || estado === 'closed' ? 'Se aplicó procedimiento estándar y se validó con usuario.' : null
    });
  }
  return tickets;
}

const knowledgeArticles = [
  {
    id: 'KB-001',
    titulo: 'Restablecer contraseña del portal interno',
    categoria: 'Acceso',
    contenido: 'Desde la pantalla de login seleccione "Olvidé mi contraseña", valide OTP y cree una clave de 12 caracteres.',
    tags: ['password', 'acceso', 'otp']
  },
  {
    id: 'KB-002',
    titulo: 'Diagnóstico rápido de impresoras de red',
    categoria: 'Hardware',
    contenido: 'Verifique energía, estado de cola, ping a impresora y reinstalación de driver corporativo.',
    tags: ['impresora', 'red', 'driver']
  },
  {
    id: 'KB-003',
    titulo: 'Checklist de resolución para incidentes VPN',
    categoria: 'Red',
    contenido: 'Validar versión del cliente VPN, actualizar certificado y revisar perfil de acceso por sede.',
    tags: ['vpn', 'conectividad', 'teletrabajo']
  },
  {
    id: 'KB-004',
    titulo: 'Manejo de errores comunes del CRM',
    categoria: 'Software',
    contenido: 'Limpiar caché, revisar permisos de rol, y ejecutar sincronización manual del workspace.',
    tags: ['crm', 'errores', 'permisos']
  }
];

const closureSurveys = [
  {
    id: 'SVY-001',
    ticketId: 'TCK-0005',
    score: 5,
    comentario: 'Respuesta rápida y clara.',
    submittedAt: '2026-04-01T16:00:00Z'
  },
  {
    id: 'SVY-002',
    ticketId: 'TCK-0014',
    score: 4,
    comentario: 'Se resolvió, pero tomó dos interacciones.',
    submittedAt: '2026-04-03T11:30:00Z'
  },
  {
    id: 'SVY-003',
    ticketId: 'TCK-0021',
    score: 5,
    comentario: 'Excelente acompañamiento del agente.',
    submittedAt: '2026-04-08T09:10:00Z'
  }
];

function seedData() {
  return {
    users: structuredClone(users),
    sedes: structuredClone(sedes),
    tickets: generateTickets(),
    knowledgeArticles: structuredClone(knowledgeArticles),
    closureSurveys: structuredClone(closureSurveys)
  };
}

module.exports = {
  seedData,
  users,
  sedes,
  knowledgeArticles,
  closureSurveys
};
