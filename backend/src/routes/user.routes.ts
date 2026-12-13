import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Registro o Login sencillo (Simulado para prototipo)
router.post('/auth', async (req: Request, res: Response) => {
  const { email, nombre } = req.body;
  try {
    let usuario = await prisma.usuario.findUnique({
      where: { email },
    });

    if (!usuario) {
      usuario = await prisma.usuario.create({
        data: {
          email,
          nombre: nombre || email.split('@')[0],
          suscripcion: 'GRATIS',
        },
      });
    }

    res.json(usuario);
  } catch (error) {
    console.error("Error en auth:", error);
    res.status(500).json({ error: 'Error en el proceso de autenticación' });
  }
});

export default router;
