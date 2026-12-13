# VacuChile - Registro de Vacunación

Aplicación web diseñada para ayudar a las familias chilenas a llevar un control riguroso de sus vacunas, basada en el Programa Nacional de Inmunizaciones (PNI) del Ministerio de Salud.

## Características Principales

- **Gestión Familiar**: Creación de múltiples perfiles por usuario (hijos, adultos, etc.).
- **Calendario PNI**: Listado dinámico de vacunas obligatorias según la edad del integrante.
- **Registro de Aplicación**: Permite guardar la fecha, lugar (recinto) y dirección de cada vacuna aplicada.
- **Diseño Mobile-First**: Optimizado para su uso en dispositivos móviles mediante Bulma CSS.
- **Modo Oscuro**: Compatibilidad nativa con las preferencias del sistema.

## Requisitos Técnicos

- **Node.js** (v18 o superior)
- **PostgreSQL** (configurado en `.env` mediante DATABASE_URL)
- **TypeScript** (utilizado en todo el proyecto)

## Estructura del Proyecto

- `/backend`: API REST construida con Express y Prisma ORM.
- `/frontend`: Aplicación cliente construida con React, Vite y Bulma.

## Instrucciones de Instalación

### 1. Configuración del BackEnd
```bash
cd backend
npm install
# Configura tu DATABASE_URL en el archivo .env
npx prisma migrate dev --name init
npx prisma db seed # Carga las vacunas del PNI
npm run dev
```

### 2. Configuración del FrontEnd
```bash
cd frontend
npm install
npm run dev
```

## Tecnologías Utilizadas

- **FrontEnd**: React, TypeScript, Bulma CSS.
- **BackEnd**: Node.js, Express, TypeScript, Prisma, PostgreSQL.
- **Autenticación Sugerida**: Supabase Auth (configurado para el plan de escalabilidad).
