# Mesa de Ayuda - Base de Proyecto

Base inicial de sistema de **mesa de ayuda** con **Next.js + TypeScript + Prisma + PostgreSQL**.

## Stack
- Next.js (App Router)
- TypeScript
- Prisma ORM
- PostgreSQL
- Docker Compose (app + db)

## Configuración rápida
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar variables de entorno:
   ```bash
   cp .env.example .env
   ```
3. Aplicar migraciones y generar cliente Prisma:
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```
4. (Opcional) Cargar datos iniciales:
   ```bash
   npm run db:seed
   ```
5. Iniciar entorno de desarrollo:
   ```bash
   npm run dev
   ```

## Docker
Levanta app + Postgres:
```bash
docker compose up --build
```

## Rutas funcionales
- `/` resumen operativo
- `/tickets` listado de tickets
- `/tickets/new` creación de ticket
- `/api/tickets` endpoint GET/POST

## Notas de Prisma
- `prisma/schema.prisma` define modelos y enums.
- `prisma/migrations/20260413000000_init/migration.sql` inicializa la estructura de tablas.
- La conexión usa `DATABASE_URL`.
