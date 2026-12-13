# GEMINI.md - VacuChile Project Context

Este archivo proporciona el contexto técnico e instrucciones operativas para el desarrollo y mantenimiento del proyecto **VacuChile**.

## 1. Descripción General del Proyecto
**VacuChile** es una aplicación web full-stack diseñada para ayudar a las familias chilenas a gestionar y registrar el historial de vacunación de sus integrantes, basándose en el **Programa Nacional de Inmunizaciones (PNI)** del Ministerio de Salud de Chile.

### Características Principales:
- Gestión de perfiles familiares (Nombre, RUT, Fecha de Nacimiento).
- Calendario dinámico de vacunas obligatorias según edad y sexo.
- Registro de aplicaciones (Fecha, lugar y dirección del recinto).
- Autenticación de usuarios por correo electrónico.
- Diseño Mobile-First con soporte para modo oscuro.

## 2. Arquitectura Técnica
El proyecto está dividido en dos partes principales:

- **Backend (`/backend`):**
    - **Lenguaje:** TypeScript.
    - **Framework:** Express.js.
    - **ORM:** Prisma.
    - **Base de Datos:** PostgreSQL.
    - **Funcionalidad:** API REST para gestión de usuarios, personas, vacunas maestras y registros de aplicación.

- **Frontend (`/frontend`):**
    - **Lenguaje:** TypeScript.
    - **Framework:** React.js (Vite).
    - **Estilos:** Bulma CSS.
    - **Funcionalidad:** Interfaz reactiva para la gestión de datos familiares y visualización del calendario PNI.

## 3. Comandos de Construcción y Ejecución

### Configuración del Backend
```bash
cd backend
npm install
# Requiere configurar DATABASE_URL y SHADOW_DATABASE_URL en .env
npx prisma migrate dev --name init
npx prisma db seed # Carga el catálogo oficial de vacunas PNI
npm run dev # Inicia en http://localhost:3001
```

### Configuración del Frontend
```bash
cd frontend
npm install
npm run dev # Inicia en http://localhost:5173
```

## 4. Convenciones de Desarrollo
- **TypeScript Estricto:** No se debe utilizar JavaScript puro. Todo el código debe estar tipado.
- **Separación de Responsabilidades:** El frontend se comunica con el backend exclusivamente a través de la API REST definida en `frontend/src/services/api.ts`.
- **Validaciones:** Se deben validar datos críticos como el RUT chileno utilizando el algoritmo de Módulo 11 (ver `frontend/src/utils/rutUtils.ts`).
- **Manejo de Fechas:** Las fechas deben tratarse con precaución respecto a las zonas horarias (UTC vs Hora Local de Chile) para evitar desfases de días en la visualización.
- **Estilos:** Se prefiere el uso de clases nativas de Bulma CSS para mantener la consistencia estética.

## 5. Estructura de Datos (Prisma)
- **Usuario:** Propietario de la cuenta.
- **Persona:** Integrante del grupo familiar.
- **VacunaMaestra:** Catálogo oficial del PNI (obligatorias y opcionales).
- **RegistroVacuna:** Vinculación entre una persona y una vacuna aplicada.

---
*Este documento es la fuente de verdad para las instrucciones operativas de la IA Gemini CLI en este repositorio.*
