# Arquitectura (resumen)

## Objetivo

Modelo mínimo de helpdesk para demo y validación de flujo operativo end-to-end.

## Componentes

1. **Capa de datos semilla (`data/seed.js`)**
   - Provee catálogo de usuarios, sedes, tickets, artículos y encuestas.
   - Permite reconstruir estado base con `seedData()`.

2. **Capa de dominio (`src/helpdesk.js`)**
   - Contiene reglas de negocio:
     - autenticación
     - permisos por rol
     - ciclo de vida de ticket (`open → assigned → resolved → closed`)
     - visibilidad de tickets por rol

3. **Capa de presentación (`index.html`, `script.js`, `style.css`)**
   - Vista estática de resumen de entregables demo.

4. **Pruebas (`tests/smoke.test.js`)**
   - Validan el flujo principal y los permisos clave.

## Decisiones de diseño

- **In-memory first:** el estado de tickets se maneja en memoria para simplificar demo.
- **Reglas explícitas por rol:** permisos centralizados en un objeto `permissions`.
- **Datos realistas reproducibles:** seed determinístico para ejecutar smoke tests sin dependencias externas.

## Evolución esperada (V2)

- Persistencia con DB (PostgreSQL).
- API REST/GraphQL sobre la capa de dominio.
- UI operativa completa con autenticación real y auditoría.
- Métricas SLA y colas por prioridad/sede.
