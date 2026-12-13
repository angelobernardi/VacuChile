import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const vacunasPNI = [
  // --- Lactantes (PNI Obligatorio) ---
  { nombre: 'BCG', edadMeses: 0, descripcion: 'Tuberculosis meníngea y diseminada.', obligatoria: true },
  { nombre: 'Hepatitis B (Recién Nacido)', edadMeses: 0, descripcion: 'Previene transmisión vertical.', obligatoria: true },
  { nombre: 'Hexavalente (1ª dosis)', edadMeses: 2, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.', obligatoria: true },
  { nombre: 'Neumocócica Conjugada (1ª dosis)', edadMeses: 2, descripcion: 'Previene neumonía y meningitis por neumococo.', obligatoria: true },
  { nombre: 'Meningocócica B (1ª dosis)', edadMeses: 2, descripcion: 'Protege contra Meningococo grupo B.', obligatoria: true },
  { nombre: 'Hexavalente (2ª dosis)', edadMeses: 4, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.', obligatoria: true },
  { nombre: 'Neumocócica Conjugada (2ª dosis)', edadMeses: 4, descripcion: 'Previene neumonía y meningitis por neumococo.', obligatoria: true },
  { nombre: 'Meningocócica B (2ª dosis)', edadMeses: 4, descripcion: 'Protege contra Meningococo grupo B.', obligatoria: true },
  { nombre: 'Hexavalente (3ª dosis)', edadMeses: 6, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.', obligatoria: true },
  { nombre: 'Tres Vírica (1ª dosis)', edadMeses: 12, descripcion: 'Sarampión, Rubéola y Parotiditis.', obligatoria: true },
  { nombre: 'Meningocócica ACWY', edadMeses: 12, descripcion: 'Previene meningitis por cepas A, C, W e Y.', obligatoria: true },
  { nombre: 'Neumocócica Conjugada (Refuerzo)', edadMeses: 12, descripcion: 'Refuerzo contra el neumococo.', obligatoria: true },
  { nombre: 'Hexavalente (Refuerzo)', edadMeses: 18, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.', obligatoria: true },
  { nombre: 'Hepatitis A', edadMeses: 18, descripcion: 'Protege contra la Hepatitis A.', obligatoria: true },
  { nombre: 'Varicela (1ª dosis)', edadMeses: 18, descripcion: 'Protege contra la peste cristal.', obligatoria: true },
  { nombre: 'Fiebre Amarilla (Isla de Pascua)', edadMeses: 18, descripcion: 'Solo para residentes o viajeros a Isla de Pascua.', obligatoria: true },
  { nombre: 'Tres Vírica (2ª dosis)', edadMeses: 36, descripcion: 'Refuerzo Sarampión, Rubéola y Parotiditis.', obligatoria: true },
  { nombre: 'Varicela (2ª dosis)', edadMeses: 36, descripcion: 'Refuerzo peste cristal.', obligatoria: true },

  // --- Etapa Escolar (PNI Obligatorio) ---
  { nombre: 'dTp (acelular) - 1º Básico', edadMeses: 72, descripcion: 'Difteria, Tétanos y Tos Convulsiva.', obligatoria: true },
  { nombre: 'VPH (1ª dosis) - 4º Básico', edadMeses: 108, descripcion: 'Virus del Papiloma Humano.', obligatoria: true },
  { nombre: 'VPH (2ª dosis) - 5º Básico', edadMeses: 120, descripcion: 'Virus del Papiloma Humano.', obligatoria: true },
  { nombre: 'dTp (acelular) - 8º Básico', edadMeses: 156, descripcion: 'Difteria, Tétanos y Tos Convulsiva.', obligatoria: true },

  // --- Adultos y Adultos Mayores (PNI) ---
  { nombre: 'dTp (acelular) - Embarazadas', edadMeses: 336, descripcion: 'Desde la semana 28 de gestación.', obligatoria: true },
  { nombre: 'Neumocócica Polisacárida', edadMeses: 780, descripcion: 'Para personas de 65 años y más.', obligatoria: true },

  // --- Vacunas Opcionales / Viajero / Campañas ---
  { nombre: 'Influenza Anual', edadMeses: 6, descripcion: 'Campaña estacional anual.', obligatoria: false },
  { nombre: 'COVID-19 Refuerzo Anual', edadMeses: 6, descripcion: 'Refuerzo según esquema MINSAL.', obligatoria: false },
  { nombre: 'Fiebre Amarilla (Viajero)', edadMeses: 9, descripcion: 'Requerida para países tropicales.', obligatoria: false },
  { nombre: 'Fiebre Tifoidea', edadMeses: 24, descripcion: 'Recomendada para viajeros a zonas con saneamiento deficiente.', obligatoria: false },
  { nombre: 'Hepatitis B (Adulto)', edadMeses: 216, descripcion: 'Esquema de 3 dosis para adultos en riesgo.', obligatoria: false },
  { nombre: 'Rabia (Pre-exposición)', edadMeses: 12, descripcion: 'Para viajeros a zonas de riesgo o personal expuesto.', obligatoria: false },
  { nombre: 'Dengue (Qdenga)', edadMeses: 48, descripcion: 'Vacuna tetravalente para viajeros a zonas endémicas.', obligatoria: false },
  { nombre: 'Rotavirus', edadMeses: 2, descripcion: 'Protege contra diarreas graves en lactantes (Clínicas privadas).', obligatoria: false },
];

async function main() {
  console.log('Iniciando carga de datos maestros VacuChile...');

  // Crear usuario de prueba
  await prisma.usuario.upsert({
    where: { email: 'test@vacuchile.cl' },
    update: {},
    create: {
      id: 'user-001',
      email: 'test@vacuchile.cl',
      nombre: 'Usuario Prueba',
      suscripcion: 'PREMIUM',
    },
  });

  console.log(`Eliminando vacunas anteriores para asegurar limpieza...`);
  // Opcional: limpiar registros para evitar conflictos de ID si se cambiaron nombres
  // await prisma.vacunaMaestra.deleteMany({});

  console.log(`Cargando ${vacunasPNI.length} vacunas al catálogo...`);
  for (const v of vacunasPNI) {
    await prisma.vacunaMaestra.upsert({
      where: { nombre: v.nombre },
      update: {
        edadMeses: v.edadMeses,
        descripcion: v.descripcion,
        obligatoria: v.obligatoria
      },
      create: {
        nombre: v.nombre,
        edadMeses: v.edadMeses,
        descripcion: v.descripcion,
        obligatoria: v.obligatoria,
      },
    });
  }
  console.log('Carga finalizada con éxito.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
