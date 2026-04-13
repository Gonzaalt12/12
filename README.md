# Helpdesk Demo V1

Proyecto base de mesa de ayuda con datos semilla y flujo completo de tickets para demostraciones funcionales.

## Requisitos

- Node.js 20+
- npm 10+
- Docker (opcional)

## Instalación local

```bash
npm install
npm test
npm start
```

Aplicación web disponible en: <http://localhost:3000>

## Ejecución con Docker

```bash
docker build -t helpdesk-demo:v1 .
docker run --rm -p 3000:3000 helpdesk-demo:v1
```

## Credenciales demo

| Rol | Usuario | Contraseña |
|---|---|---|
| Supervisor | `supervisor1@demo.local` | `Demo1234!` |
| Agente | `agente1@demo.local` | `Demo1234!` |
| Usuario final | `usuario1@demo.local` | `Demo1234!` |

> Todos los usuarios demo usan la misma contraseña: `Demo1234!`.

## Seed de datos incluido

- 20 usuarios (3 supervisores, 6 agentes, 11 usuarios finales)
- 8 sedes demo
- 42 tickets realistas
- 4 artículos de conocimiento
- 3 encuestas de cierre

Fuente: `data/seed.js`.

## Flujo funcional

1. **Login**: autenticación por `email + password`.
2. **Creación**: usuario final crea ticket en estado `open`.
3. **Asignación**: supervisor asigna a agente y pasa a `assigned`.
4. **Resolución**: agente asignado resuelve y pasa a `resolved`.
5. **Cierre**: supervisor cierra y registra encuesta de cierre (`closed`).
6. **Acceso por rol**:
   - Usuario: solo sus tickets.
   - Agente: solo tickets asignados.
   - Supervisor: todos los tickets.

Lógica central en `src/helpdesk.js`.

## Pruebas smoke mínimas

```bash
npm test
```

Cobertura smoke incluida:

- login
- creación/asignación/resolución/cierre
- validación de permisos por rol
- validación de cantidades mínimas del seed
