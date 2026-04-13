const { seedData } = require('../data/seed');

const permissions = {
  usuario: ['ticket:create', 'ticket:view:own'],
  agente: ['ticket:view:assigned', 'ticket:resolve'],
  supervisor: ['ticket:view:all', 'ticket:assign', 'ticket:close']
};

function initState() {
  const data = seedData();
  return {
    ...data,
    nextTicketNumber: data.tickets.length + 1
  };
}

function can(user, action) {
  return permissions[user.rol]?.includes(action) ?? false;
}

function authenticate(state, email, password) {
  const user = state.users.find((candidate) => candidate.email === email && candidate.password === password);
  if (!user) {
    throw new Error('Credenciales inválidas');
  }
  return user;
}

function createTicket(state, requesterId, payload) {
  const requester = state.users.find((user) => user.id === requesterId);
  if (!requester || !can(requester, 'ticket:create')) {
    throw new Error('Usuario sin permiso para crear tickets');
  }

  const ticket = {
    id: `TCK-${String(state.nextTicketNumber).padStart(4, '0')}`,
    titulo: payload.titulo,
    descripcion: payload.descripcion,
    categoria: payload.categoria,
    prioridad: payload.prioridad ?? 'media',
    estado: 'open',
    sedeId: requester.sedeId,
    requesterId,
    assignedTo: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    resolution: null
  };

  state.tickets.unshift(ticket);
  state.nextTicketNumber += 1;
  return ticket;
}

function assignTicket(state, supervisorId, ticketId, agentId) {
  const supervisor = state.users.find((user) => user.id === supervisorId);
  if (!supervisor || !can(supervisor, 'ticket:assign')) {
    throw new Error('Usuario sin permiso para asignar tickets');
  }

  const agent = state.users.find((user) => user.id === agentId);
  if (!agent || agent.rol !== 'agente') {
    throw new Error('El usuario destino no es agente');
  }

  const ticket = state.tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    throw new Error('Ticket no encontrado');
  }

  ticket.assignedTo = agent.id;
  ticket.estado = 'assigned';
  ticket.updatedAt = new Date().toISOString();
  return ticket;
}

function resolveTicket(state, agentId, ticketId, resolution) {
  const agent = state.users.find((user) => user.id === agentId);
  if (!agent || !can(agent, 'ticket:resolve')) {
    throw new Error('Usuario sin permiso para resolver tickets');
  }

  const ticket = state.tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    throw new Error('Ticket no encontrado');
  }

  if (ticket.assignedTo !== agentId) {
    throw new Error('Solo el agente asignado puede resolver este ticket');
  }

  ticket.estado = 'resolved';
  ticket.resolution = resolution;
  ticket.updatedAt = new Date().toISOString();
  return ticket;
}

function closeTicket(state, supervisorId, ticketId, survey) {
  const supervisor = state.users.find((user) => user.id === supervisorId);
  if (!supervisor || !can(supervisor, 'ticket:close')) {
    throw new Error('Usuario sin permiso para cerrar tickets');
  }

  const ticket = state.tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    throw new Error('Ticket no encontrado');
  }

  if (ticket.estado !== 'resolved') {
    throw new Error('Solo se pueden cerrar tickets resueltos');
  }

  ticket.estado = 'closed';
  ticket.updatedAt = new Date().toISOString();

  state.closureSurveys.push({
    id: `SVY-${String(state.closureSurveys.length + 1).padStart(3, '0')}`,
    ticketId,
    score: survey.score,
    comentario: survey.comentario,
    submittedAt: new Date().toISOString()
  });

  return ticket;
}

function visibleTicketsFor(state, userId) {
  const user = state.users.find((item) => item.id === userId);
  if (!user) return [];

  if (can(user, 'ticket:view:all')) return state.tickets;
  if (can(user, 'ticket:view:assigned')) return state.tickets.filter((ticket) => ticket.assignedTo === userId);
  if (can(user, 'ticket:view:own')) return state.tickets.filter((ticket) => ticket.requesterId === userId);
  return [];
}

module.exports = {
  initState,
  authenticate,
  createTicket,
  assignTicket,
  resolveTicket,
  closeTicket,
  visibleTicketsFor
};
