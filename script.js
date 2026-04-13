const summary = {
  usuarios: 20,
  supervisores: 3,
  agentes: 6,
  sedes: 8,
  tickets: 42,
  articulosKB: 4,
  encuestasCierre: 3
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('seed-summary');
  root.innerHTML = `
    <ul>
      <li>Usuarios totales: <strong>${summary.usuarios}</strong></li>
      <li>Supervisores: <strong>${summary.supervisores}</strong></li>
      <li>Agentes: <strong>${summary.agentes}</strong></li>
      <li>Sedes demo: <strong>${summary.sedes}</strong></li>
      <li>Tickets realistas: <strong>${summary.tickets}</strong></li>
      <li>Artículos de conocimiento: <strong>${summary.articulosKB}</strong></li>
      <li>Encuestas de cierre: <strong>${summary.encuestasCierre}</strong></li>
    </ul>
  `;
});
