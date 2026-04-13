const test = require('node:test');
const assert = require('node:assert/strict');

const { users, sedes, knowledgeArticles } = require('../data/seed');
const {
  initState,
  authenticate,
  createTicket,
  assignTicket,
  resolveTicket,
  closeTicket,
  visibleTicketsFor
} = require('../src/helpdesk');

test('seed cumple cantidades obligatorias', () => {
  const supervisors = users.filter((u) => u.rol === 'supervisor');
  const agents = users.filter((u) => u.rol === 'agente');

  assert.equal(users.length, 20);
  assert.equal(supervisors.length, 3);
  assert.equal(agents.length, 6);
  assert.equal(sedes.length, 8);
  assert.ok(knowledgeArticles.length >= 3);
});

test('smoke: login + crear + asignar + resolver + cerrar', () => {
  const state = initState();

  const usuario = authenticate(state, 'usuario1@demo.local', 'Demo1234!');
  const supervisor = authenticate(state, 'supervisor1@demo.local', 'Demo1234!');
  const agente = authenticate(state, 'agente1@demo.local', 'Demo1234!');

  const creado = createTicket(state, usuario.id, {
    titulo: 'Error en acceso al ERP',
    descripcion: 'No valida MFA al ingresar desde casa.',
    categoria: 'Acceso',
    prioridad: 'alta'
  });
  assert.equal(creado.estado, 'open');

  const asignado = assignTicket(state, supervisor.id, creado.id, agente.id);
  assert.equal(asignado.estado, 'assigned');

  const resuelto = resolveTicket(state, agente.id, creado.id, 'Se reinició token MFA y se validó acceso.');
  assert.equal(resuelto.estado, 'resolved');

  const cerrado = closeTicket(state, supervisor.id, creado.id, {
    score: 5,
    comentario: 'Caso resuelto correctamente.'
  });
  assert.equal(cerrado.estado, 'closed');
});

test('smoke: acceso por rol', () => {
  const state = initState();
  const usuario = authenticate(state, 'usuario1@demo.local', 'Demo1234!');
  const supervisor = authenticate(state, 'supervisor1@demo.local', 'Demo1234!');

  const ticket = createTicket(state, usuario.id, {
    titulo: 'Monitor con parpadeo',
    descripcion: 'El monitor principal parpadea al abrir hojas de cálculo.',
    categoria: 'Hardware'
  });

  const visiblesUsuario = visibleTicketsFor(state, usuario.id);
  assert.ok(visiblesUsuario.some((t) => t.id === ticket.id));

  assert.throws(() => assignTicket(state, usuario.id, ticket.id, 'USR-004'));

  const visiblesSupervisor = visibleTicketsFor(state, supervisor.id);
  assert.ok(visiblesSupervisor.some((t) => t.id === ticket.id));
});
