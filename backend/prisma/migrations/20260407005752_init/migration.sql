-- CreateTable
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "nombre" TEXT,
    "suscripcion" TEXT NOT NULL DEFAULT 'GRATIS',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Persona" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellidos" TEXT NOT NULL,
    "rut" TEXT,
    "fechaNacimiento" TIMESTAMP(3) NOT NULL,
    "sexo" TEXT,
    "embarazada" BOOLEAN NOT NULL DEFAULT false,
    "usuarioId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Persona_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VacunaMaestra" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "edadMeses" INTEGER NOT NULL,
    "obligatoria" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "VacunaMaestra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RegistroVacuna" (
    "id" TEXT NOT NULL,
    "personaId" TEXT NOT NULL,
    "vacunaId" TEXT NOT NULL,
    "fechaAplicacion" TIMESTAMP(3) NOT NULL,
    "recinto" TEXT NOT NULL,
    "direccion" TEXT,
    "comentarios" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RegistroVacuna_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Persona_rut_key" ON "Persona"("rut");

-- CreateIndex
CREATE UNIQUE INDEX "VacunaMaestra_nombre_key" ON "VacunaMaestra"("nombre");

-- AddForeignKey
ALTER TABLE "Persona" ADD CONSTRAINT "Persona_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistroVacuna" ADD CONSTRAINT "RegistroVacuna_personaId_fkey" FOREIGN KEY ("personaId") REFERENCES "Persona"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistroVacuna" ADD CONSTRAINT "RegistroVacuna_vacunaId_fkey" FOREIGN KEY ("vacunaId") REFERENCES "VacunaMaestra"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
