import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const vacunasPNI = [
  // Recién Nacidos
  { nombre: 'BCG', edadMeses: 0, descripcion: 'Protege contra la tuberculosis meníngea y diseminada.' },
  { nombre: 'Hepatitis B', edadMeses: 0, descripcion: 'Previene la transmisión vertical de Hepatitis B.' },
  
  // 2 meses
  { nombre: 'Hexavalente (1ª dosis)', edadMeses: 2, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.' },
  { nombre: 'Neumocócica Conjugada (1ª dosis)', edadMeses: 2, descripcion: 'Contra el neumococo.' },
  { nombre: 'Meningocócica B (1ª dosis)', edadMeses: 2, descripcion: 'Contra el Meningococo grupo B.' },

  // 4 meses
  { nombre: 'Hexavalente (2ª dosis)', edadMeses: 4, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.' },
  { nombre: 'Neumocócica Conjugada (2ª dosis)', edadMeses: 4, descripcion: 'Contra el neumococo.' },
  { nombre: 'Meningocócica B (2ª dosis)', edadMeses: 4, descripcion: 'Contra el Meningococo grupo B.' },

  // 6 meses
  { nombre: 'Hexavalente (3ª dosis)', edadMeses: 6, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.' },

  // 12 meses
  { nombre: 'Tres Vírica (1ª dosis)', edadMeses: 12, descripcion: 'Sarampión, Rubéola y Parotiditis.' },
  { nombre: 'Meningocócica ACWY', edadMeses: 12, descripcion: 'Dosis única.' },
  { nombre: 'Neumocócica Conjugada (Refuerzo)', edadMeses: 12, descripcion: 'Refuerzo contra el neumococo.' },

  // 18 meses
  { nombre: 'Hexavalente (Refuerzo)', edadMeses: 18, descripcion: 'Difteria, Tétanos, Tos Convulsiva, Hepatitis B, Hib, Polio.' },
  { nombre: 'Hepatitis A', edadMeses: 18, descripcion: 'Dosis única.' },
  { nombre: 'Varicela (1ª dosis)', edadMeses: 18, descripcion: 'Contra la varicela.' },

  // 36 meses
  { nombre: 'Tres Vírica (2ª dosis)', edadMeses: 36, descripcion: 'Sarampión, Rubéola y Parotiditis.' },
  { nombre: 'Varicela (2ª dosis)', edadMeses: 36, descripcion: 'Contra la varicela.' },
];

async function main() {
  console.log('Iniciando carga de datos de prueba...');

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

  console.log('Iniciando carga de vacunas PNI...');
  for (const v of vacunasPNI) {
    await prisma.vacunaMaestra.upsert({
      where: { nombre: v.nombre },
      update: {
        edadMeses: v.edadMeses,
        descripcion: v.descripcion
      },
      create: {
        nombre: v.nombre,
        edadMeses: v.edadMeses,
        descripcion: v.descripcion,
        obligatoria: true,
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
