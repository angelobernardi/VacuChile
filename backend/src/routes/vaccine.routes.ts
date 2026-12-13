import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Obtener todas las vacunas maestras (obligatorias y opcionales)
router.get('/master', async (req: Request, res: Response) => {
  try {
    const vacunas = await prisma.vacunaMaestra.findMany({
      orderBy: { edadMeses: 'asc' },
    });
    res.json(vacunas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener catálogo de vacunas' });
  }
});

// Registrar la aplicación de una vacuna
router.post('/registro', async (req: Request, res: Response) => {
  const { personaId, vacunaId, fechaAplicacion, recinto, direccion, comentarios } = req.body;
  try {
    const registro = await prisma.registroVacuna.create({
      data: {
        personaId,
        vacunaId,
        fechaAplicacion: new Date(fechaAplicacion),
        recinto,
        direccion,
        comentarios,
      },
    });
    res.status(201).json(registro);
  } catch (error) {
    res.status(400).json({ error: 'Error al registrar vacunación' });
  }
});

export default router;
