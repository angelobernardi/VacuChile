import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Obtener todos los perfiles de un usuario
router.get('/:usuarioId', async (req: Request, res: Response) => {
  const { usuarioId } = req.params;
  try {
    const perfiles = await prisma.persona.findMany({
      where: { usuarioId },
      include: { registros: true },
    });
    res.json(perfiles);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener perfiles' });
  }
});

// Crear un nuevo perfil familiar
router.post('/', async (req: Request, res: Response) => {
  const { nombre, apellidos, rut, fechaNacimiento, sexo, embarazada, usuarioId } = req.body;
  try {
    const nuevaPersona = await prisma.persona.create({
      data: {
        nombre,
        apellidos,
        rut,
        fechaNacimiento: new Date(fechaNacimiento),
        sexo,
        embarazada,
        usuarioId,
      },
    });
    res.status(201).json(nuevaPersona);
  } catch (error) {
    console.error("Error detallado al crear persona:", error);
    res.status(400).json({ error: 'Error al crear perfil', details: error });
  }
});

// Actualizar un perfil existente
router.put('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nombre, apellidos, rut, fechaNacimiento, sexo, embarazada } = req.body;
  try {
    const personaActualizada = await prisma.persona.update({
      where: { id },
      data: {
        nombre,
        apellidos,
        rut,
        fechaNacimiento: new Date(fechaNacimiento),
        sexo,
        embarazada,
      },
    });
    res.json(personaActualizada);
  } catch (error) {
    console.error("Error al actualizar persona:", error);
    res.status(400).json({ error: 'Error al actualizar perfil' });
  }
});

export default router;
